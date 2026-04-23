import React from 'react';
import { View } from 'react-native';
import Constants from 'expo-constants'
import * as SecureStore from 'expo-secure-store'
import { decode as atob, encode as btoa } from 'base-64'
import { Accelerometer } from 'expo-sensors';
import {
  Platform
} from 'react-native';

const ios = Platform.OS == 'ios' ;
export const xhr = async (url, callback, params = {}, payload, method, header, disContTyp, gForm) => {
    //console.log(url, params);
    let { user, pass } = Constants.expoConfig.extra.gFormKeys;
    let cred = gForm?user + ':' + pass:await SecureStore.getItemAsync("email") + ':' + await SecureStore.getItemAsync("password");
    let queryString = Object.keys(params).map((key) => {
        return encodeURIComponent(key) + '=' + encodeURIComponent(params[key])
    }).join('&')
    let request = new XMLHttpRequest()

    request.onload = async (e) => {
      if (request.readyState === request.DONE) {
        //console.log(request.response)
        if (callback) { callback(JSON.parse(request.response)) }
      }
    }
    
    request.onerror = async(e) => {
        console.log('Error', JSON.stringify(e))
        _notifyH(await SecureStore.getItemAsync("email") + ' XHR error: ' + url + ' ' + JSON.stringify(e))
    }
    
    request.open(method?method:'GET', url)
    request.setRequestHeader('Authorization', 'Basic '+ btoa(cred))
    !disContTyp && request.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded')
    header && request.setRequestHeader(header.name, header.value)
    request.send(payload)

}

export const _serialize = (obj) => {
  var str = [];
  for (var p in obj)
    if (obj.hasOwnProperty(p)) {
      if (obj[p] && typeof obj[p] === 'object' && !Array.isArray(obj[p])) {
        str.push(Object.entries(obj[p]).map(itm => {
          return encodeURIComponent(p) + '[' + itm[0] + ']=' + itm[1]
        }).join('&'));
      } else if (Array.isArray(obj[p])) {
        str.push(obj[p].map(itm => {
          return encodeURIComponent(p) + '[]=' + itm
        }).join('&'));
      } else {
        str.push(encodeURIComponent(p) + "=" + encodeURIComponent(obj[p]));
      }
    }
  return str.join("&");
}

export const _notifyH = ( mes, mesObj, callback ) => {
  let devInf = `\n\n\nERROR = ${mes} \n`
  devInf += `appVersion = ${Constants.expoConfig.version} \n\n\n`
  
  //Object.keys(Device)
    //.filter(key => (typeof Device[key] != 'function'))
    //.map(key =>  devInf += `${key} = ${(typeof Device[key]==='object')?JSON.stringify(Device[key]):Device[key]} \n`)  
   
  xhr(Constants.expoConfig.extra.endpoints.dmtAjax, r => {
    console.log('_notifyH '+r.success, mes)
    callback?callback():null
  }, {}, _serialize({action:'send_bug_report', html: devInf }), 'POST', { name: 'x-from', value: 'dppapp' }) 
}

export const _getTireModelsSizes = (callback) => {
  xhr(Constants.expoConfig.extra.endpoints.dmtAjax, r => {
    let unique = []
    //r.map(i=>console.log(i.name_id, i.name))
    //r.map(model=>{ unique[model.name_id] = { model, sizes: r.filter(s => model.name_id==s.name_id) }})
    let filRes = r.filter(t=>t.map_pricing!='0.00')
    filRes.map(i=>unique[i.name_id]=i)
    let tireModels = unique.filter(s=>s!==undefined).map(({ name: value, name_id: id }) => ({ value, id }))
    let tireSizes = filRes.map(({ 
      size: value, id, map_pricing, name_id: model_id }) => ({ value, id, model_id, map_price: map_pricing 
    }))
    callback ({ tireModels, tireSizes, isLoading: false })
  }, {}, _serialize({ action: 'tires_list' }), 'POST', { name: 'x-from', value: 'dppapp' })
}


export const _getTireModelsSizesMarg = (callback) => {
  xhr(Constants.expoConfig.extra.endpoints.dmtAjax, r => {
    let unique = []
    //r.map(i=>console.log(i.name_id, i.name))
    //r.map(model=>{ unique[model.name_id] = { model, sizes: r.filter(s => model.name_id==s.name_id) }})
    let filRes = r.filter(t=>t.map_pricing!='0.00')
    filRes.map(i=>unique[i.name_id]=i)
    let tireModels = unique.filter(s=>s!==undefined).map(({ name: value, name_id: id }) => ({ value, id }))
    let tireSizes = filRes.map(({ 
      size: value, id, map_pricing, name_id: model_id, front, sidewall }) => ({ value: value + (sidewall?' (' + sidewall + ')':''), id, model_id, map_price: map_pricing, front, sidewall 
    }))
    callback ({ tireModels, tireSizes, isLoading: false })
  }, {}, _serialize({ action: 'tires_list' }), 'POST', { name: 'x-from', value: 'dppapp' })
}

export const _getTire = (tirNam, callback) => {
  const defObj = { tab: 'all', action: 'find_tires', format: 'json' }
  xhr(Constants.expoConfig.extra.endpoints.dmtAjax, r => {
    let tire = r.find(tire=>tire.name.toLowerCase()==tirNam.toLowerCase())
    callback(tire)
  }, {}, _serialize(defObj), 'POST', { name: 'x-from', value: 'dppapp' })
}

export const c = console.log

export const is_dad = async callback => await SecureStore.getItemAsync("is_dad").then(d=>(d=='true')?alert('Only ______ Pro Dealers have access to this feature'):callback())

export const deviceMotion = () => {
  const THRESHOLD = ios?220:450;
  let last_x, last_y, last_z;
  let lastUpdate = 0;
  Accelerometer.addListener(accelerometerData => {
    let { x, y, z } = accelerometerData;
    let currTime = Date.now();
    if ((currTime - lastUpdate) > 100) {
      let diffTime = (currTime - lastUpdate);
      lastUpdate = currTime;
      let speed = Math.abs(x + y + z - last_x - last_y - last_z) / diffTime * 10000;
      if (speed > THRESHOLD) {
        alert();
      }
      last_x = x;
      last_y = y;
      last_z = z;
    }
  });
  /*DeviceMotion.setUpdateInterval(1000)
  DeviceMotion.addListener(motionData => {
    console.log(motionData)
  });*/
}

export class SafeAreaSpacer extends React.Component {

  constructor (props) {
    super(props)
    this.state = {
      safeAreaHeight: 0
    }
  }

  componentDidMount = async() => {
    this.setState({
      safeAreaHeight: await SecureStore.getItemAsync('safeAreaHeight')
    })
  }

  render (){
    const { safeAreaHeight } = this.state      
    const { style } = this.props         
    return <View style={{ height: parseInt(safeAreaHeight),zIndex: 1, width: '100%', backgroundColor: '#121212', ...style,  }} />
  }
}