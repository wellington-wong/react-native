import React from 'react';
import {
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  FlatList,
  Linking,
  Animated,
  Easing,
  Dimensions,
  Image,
  Switch
} from 'react-native';
//import * as Permissions from 'expo-permissions';
import * as SecureStore from 'expo-secure-store'
import Constants from 'expo-constants'
import { StatusBar } from 'expo-status-bar'
import { Ionicons } from '@expo/vector-icons';
import { decode as atob, encode as btoa } from 'base-64';
import { FontAwesome } from '../../components/FontAwesome';
import RenderHTML, { defaultSystemFonts, defaultHTMLElementModels, HTMLContentModel, } from 'react-native-render-html';
import { isIphoneX } from 'react-native-iphone-x-helper';
import { SafeAreaSpacer } from '../../components/Helper';
import { 
  AcuminProCondensed, 
  AcuminProCondensedBold,
  AcuminProCondensedLight,
  AcuminProCondensedSemiBold,
  AcuminProCondensedMedium
} from '../../components/StyledText';

const ios = Platform.OS == 'ios' ;
const {height, width} = Dimensions.get('window');
export default class MoreSubpageScreen extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      allPoints: [],
      tirePoints: [],
      isLoading: true,
      images: [],
      isModalImage: false,
      isModalPDF: false,
      isModalVisible: false,
      animateHeight: new Animated.Value(0),
      index: 0,
      routes: [
        { key: 'first', title: 'TIRE POINTS' },
        { key: 'second', title: 'ALL POINTS' },
      ],
      showModal: false,
      hideClose: false,
      moreRoutes: {
        login: 'LoginStack'
      },
      showModalCamera: false,
      appSettings: [],
      email: null,
      password: null,
      privacy:  '<span>Loading...</span>',
      tirePointValues: [{name: 'Loading...'}],
      pointsDisclaimer: '<span>Loading...</span>'
    }
  }

  componentDidMount = () => {
    this.props.navigation.addListener('focus', async ()=>{

      let stayLoggedIn = await SecureStore.getItemAsync("stayLoggedIn");

      this.state.animateHeight.addListener(({value}) => this._value = value);

      this.setState({
        totalPoints: await SecureStore.getItemAsync("totalPoints"),
        dealerFirstName: await SecureStore.getItemAsync("dealerFirstName"),
        dealerLastName: await SecureStore.getItemAsync("dealerLastName"),
        dealershipName: await SecureStore.getItemAsync("dealershipName"),
        email: await SecureStore.getItemAsync("email"),
        password: await SecureStore.getItemAsync("password"),
        appSettings: [
          { key: 'stayLoggedIn', permission: 'Always stay logged into app?', status: (stayLoggedIn == 'true') ? true : false },
        ],
        email: await SecureStore.getItemAsync("email"),
        password: await SecureStore.getItemAsync("password")
      });

      this.xhrHelper();
      this.props.navigation.addListener('didFocus', () => {
        this.xhrHelper();
      });  

      this.props.navigation.addListener('didBlur', () => {
        clearInterval(this.interval);
      });  
    })

    // Check for notifications
    /*this.notifications._check();
    this.interval = setInterval(() => {
      //this.notifications._check();
    }, Constants.expoConfig.extra.notification.interval);*/
  }

  getPoints = async () => {
    
    let cred = this.state.email + ':' + this.state.password;
    fetch(Constants.expoConfig.extra.endpoints.points, {
      method: 'get', 
      headers: new Headers({
        'Authorization': 'Basic '+ btoa(cred), 
      })
    })
    .then((response) => response.json())
    .then((responseJson) => {
      let tirePoints = [];
      responseJson.map((item) => {
        if (item.entry.indexOf('Tire Sale') >= 0 && item.entry.indexOf('Invoice') >= 0) {
          tirePoints.push(item);
        }
      });
      this.setState({
        isLoading: false,
        allPoints: responseJson.slice(0, 25),
        tirePoints,
      }, function(){});
    })
    .catch((error) => {
      console.error(error);
    });

  }  

  render() {
    const { data, isLoading, dealerFirstName, dealerLastName, dealershipName, moreRoutes, appSettings } = this.state;
    const { CAMERA, CAMERA_ROLL, NOTIFICATIONS, stayLoggedIn, tirePointValues, pointsDisclaimer, privacy } = this.state;
    let subpageTitle = 'TIRE POINT VALUES';
    let pageKey = 'tirePointValues';
    if (this.props.route.params) {
      subpageTitle = this.props.route.params.subpageTitle;
      pageKey = this.props.route.params.pageKey;
    }
    let banner = require('../../assets/images/more-bg.png');
    if (pageKey == 'tirePointValues') { banner = require('../../assets/images/tire-point-values-banner.png') }

    let pageTitle = subpageTitle ? subpageTitle : 'null'

    const pageHeaderTitle = subpageTitle ? subpageTitle : 'null'

    if (pageTitle == 'FAQ') {
      pageTitle  = 'QUESTIONS?'
    }

    return(
      <View style={[ styles.container, { borderTopColor: '#18191a', backgroundColor: '#fff' } ]}>
        <StatusBar style={ 'light' } />
        <SafeAreaSpacer style={{ backgroundColor: '#18191a' }} />
        <View style={{ height: ios?62.5:55, backgroundColor: '#18191a', alignItems: 'center', justifyContent: 'space-between', flexDirection: 'row' }}>
          <View style={{ left: 10 }}>
            <TouchableOpacity onPress={() => this._navigate('MORE')}>
              <Ionicons name={ 'ios-arrow-back' } size={ 30 } color="#fff"  style={{ textAlign: 'center', width: 30, height: 30 }} />
              {/*<FontAwesome name="arrow-left" color={'#fff'} size={26} style={{ padding: 10, paddingRight: 50 }}></FontAwesome>*/}
            </TouchableOpacity>
          </View>
          <AcuminProCondensedSemiBold style={{ letterSpacing: 2, color: '#fff', textAlign: 'center', top: ios?3:0 }}>{ pageHeaderTitle }</AcuminProCondensedSemiBold>
          <View style={{ width: 30 }} />
        </View>
        <View style={{ alignItems: 'center', backgroundColor: '#f1f4f6' }}>
          <Image style={{ width: '100%', height: 150 }}  source={ banner } />
          {pageKey != 'tirePointValues' && <View style={{ position: 'absolute', justifyContent: 'center', alignItems: 'center', width: '100%', height: '100%' }}>
            <AcuminProCondensedSemiBold style={{ fontSize: 30, letterSpacing: 1, marginTop: (Platform.OS === 'ios' ? 20 : 0) }}>{pageTitle}</AcuminProCondensedSemiBold>
          </View>}
        </View>
        <ScrollView style={{ backgroundColor: '#fff', marginBottom: ((Platform.OS == 'ios') ? ((height < 600) ? 10 : (isIphoneX() ? 20 : 20)) : 10) }} ref={ scrollPost => this.scrollPos = scrollPost }>
          <View style={{ width: '90%', alignSelf: 'center', marginTop: 10 }}>
            { pageKey  == 'pointsDisclaimer' && <RenderHTML { ...DEFAULT_PROPS } source={{ html: pointsDisclaimer.post_content ? pointsDisclaimer.post_content : '<span>Loading...</span>' }} imagesMaxWidth={Dimensions.get('window').width} 
            /> }
            { pageKey == 'privacy' && <RenderHTML { ...DEFAULT_PROPS } source={{ html: privacy.post_content ? privacy.post_content : '<span>Loading...</span>' }} imagesMaxWidth={Dimensions.get('window').width} /> }
          </View>
          { pageKey  == 'tirePointValues' && 
          <FlatList
            data={tirePointValues}
            renderItem={
              ({item, index}) => 
              <View style={{ flexDirection: 'row', paddingLeft: 40, paddingRight: 40, backgroundColor: ((index % 2 != 0) ? '#f1f4f6' : '#fff') }}>
                <AcuminProCondensed style={{ maxWidth: 200, letterSpacing: 0.5, fontSize: 18, paddingBottom: 15, paddingTop: 25 }}>{ item.name }</AcuminProCondensed>
                <View style={{ flex: 1, alignItems: 'flex-end' }}>
                  <AcuminProCondensedMedium style={{ letterSpacing: 1, fontSize: 25, paddingBottom: 5, paddingTop: 15 }}>{ item.points }</AcuminProCondensedMedium>
                </View>
              </View>
            }
            keyExtractor={(item, index) => index.toString()}
          /> }
          { pageKey  == 'appSettings' && 
          <FlatList
            data={appSettings}
            renderItem={
              ({item, index}) => 
              <View style={{ flexDirection: 'row', paddingLeft: ((height < 600) ? 30 : 40 ), paddingRight: ((height < 600) ? 30 : 40 ), backgroundColor: ((index % 2 != 0) ? '#f1f4f6' : '#fff') }}>
                <AcuminProCondensed style={{ letterSpacing: 0.5, fontSize: 18, paddingBottom: 15, paddingTop: 25 }}>{ item.permission }</AcuminProCondensed>
                <View style={{ flex: 1, alignItems: 'flex-end', justifyContent: 'center' }}>
                  {/*<AcuminProCondensedMedium style={{ letterSpacing: 1, fontSize: 15, paddingBottom: 5, paddingTop: 20 }}>{ item.status ? 'Yes' : 'No' }</AcuminProCondensedMedium>*/}
                  <PermissionCheckBox
                    style={{flex: 1, padding: 10, marginTop: 8}}
                    item={item}
                    isChecked={item.status}
                  />

                </View>
              </View>
            }
            keyExtractor={(item, index) => index.toString()}
          /> }
          { pageKey  == 'faq' && 
          <FlatList
            data={faq}
            renderItem={
              ({item, index}) => <FAQ index={index} values={item} />
            }
            keyExtractor={(item, index) => index.toString()}
            style={{ marginTop: -10 }}
          /> }
        </ScrollView>
        {/*<Notification ref={ instance => { this.notifications = instance }} />*/}
      </View>
    );
  }

  startInterval = () => {    
    this.interval = setInterval(() => {
      //this.notifications._check();
    }, Constants.expoConfig.extra.notification.interval);
  };

  _navigate = (route) => {
    this.props.navigation.navigate(route);
  }

  toggleModal = () => {
    this.setState ({
      showModal: !this.state.showModal
    });
  };

  _toggleClose = (bool) => {
    this.setState({
      hideClose: bool
    });
  }

  _moreNavigate = (key) => {
    switch(true) {
      case (key == 'signOut'): 
        this._navigate(this.state.moreRoutes.login)
        break;
    }
  }

  xhrHelper = () => {
    
    let { pageKey } = this.props.route.params;
    let url = Constants.expoConfig.extra.endpoints[pageKey];    
    let cred = this.state.email + ':' + this.state.password;
    
    if (['privacy', 'tirePointValues', 'pointsDisclaimer'].indexOf(pageKey) == -1) { return; }

    const xhr = new XMLHttpRequest();
    xhr.open('get', url)
    xhr.setRequestHeader('Authorization', 'Basic '+ btoa(cred))

    xhr.onload = (e) => {
      if (e.target.readyState == e.target.DONE) {
        this.setState({
          [pageKey]: JSON.parse(e.target.responseText)
        });
      }
    }
    xhr.onerror = (e) => {
        console.log(e)
        //alert(e)
    }

    xhr.upload.onprogress = (e) => {
        //const percent = Math.floor((e.loaded / e.total) * 100)
        //this.setState({percent})
    }

    xhr.send()
  }

}

class FAQ extends React.Component {
  constructor(props) {
    super(props); 
    this.state = { 
      animation: new Animated.Value(0),
      spinValue: new Animated.Value(0),
      answerHeight: 0
    };
  }

  componentDidMount = () => {
    this.state.animation.addListener(({value}) => this._value = value);
  }

  startAnimation = (height) => {
    if (this.state.animation._value == 0) {
      Animated.timing(this.state.animation, { toValue: height, duration: 250, useNativeDriver: true }).start();
      Animated.timing(
        this.state.spinValue,
          {
            toValue: 1,
            duration: 250,
            easing: Easing.linear,
            useNativeDriver: true
          }
      ).start();
    } else {
      Animated.timing(this.state.animation, { toValue: 0, duration: 500, useNativeDriver: true }).start();
      Animated.timing(
          this.state.spinValue,
        {
          toValue: 0,
          duration: 250,
          easing: Easing.linear,
          useNativeDriver: true
        }
      ).start();
    }
  }

  render() {
    const { values, index } = this.props;
    const spin = this.state.spinValue.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', '-180deg']
    });

    return (
      <View style={{ paddingTop: (Platform.OS == 'android' ? 5 : 15), paddingBottom: 15, backgroundColor: ((index % 2 != 0) ? '#f1f4f6' : '#fff') }}>

        <TouchableOpacity onPress={() => this.startAnimation(((height < 600) ? values.height + 20 : values.height ))}>
          <View style={{ flexDirection: 'row', marginTop: (isIphoneX ? 8 : 0) }}>
            <View style={{ justifyContent: 'center', marginLeft: 15, marginRight: 15}}>
              <AcuminProCondensedMedium style={{ fontSize: 30,  }}>Q</AcuminProCondensedMedium>
            </View> 
            <View style={{ justifyContent: 'center', flex: 1 }}>
              <AcuminProCondensedSemiBold style={{ fontSize: 18, marginRight: 5, letterSpacing: 0.5 }}>{ values.question }</AcuminProCondensedSemiBold>                                   
            </View>
            <Animated.View style={{ transform: [{rotate: spin}], justifyContent: 'center', marginRight: 5 }}>
              <FontAwesome name="angle-up" size={25} style={{ padding: 8, lineHeight: 20 }}></FontAwesome>                  
            </Animated.View>
          </View>
        </TouchableOpacity>

        <Animated.View style={{ height: this.state.animation, flexDirection: 'row',  }}>      
          <View style={{ justifyContent: 'flex-start', marginLeft: 15, marginRight: 15, marginTop: 12 }}>
            <AcuminProCondensedMedium style={{ fontSize: 30, letterSpacing: 1, color: '#6fedce', height: 30 }}>A</AcuminProCondensedMedium>
          </View> 
          <View style={{ width: '80%', borderLeftWidth: 2, borderLeftColor: '#6fedce', paddingLeft: 10, marginTop: 12, marginBottom: 10 }}>
          <HTML { ...DEFAULT_PROPS } html={ values.answer } imagesMaxWidth={Dimensions.get('window').width} />
          </View>
        </Animated.View>
      </View>
    );
  }

}
class PermissionCheckBox extends React.Component {

  constructor(props) {
    super(props); 
    this.state = { 
      isChecked: this.props.isChecked
    };
  }

  componentDidMount = () => {
  }

  render() {
    const { item, permissions } = this.props;
    const { isChecked } = this.state;
    let status = [item.key];
    return (
      <Switch
      {...this.props}
      value={isChecked}
      onValueChange={() => {
        this.allowPermission(item.key)
      }}
      style={{ marginTop: 5 }}
    />
    );
  }

  allowPermission = async (key) => {
    const { isChecked } = this.state;

    if ('stayLoggedIn' == key) {
      let stayLoggedIn = await SecureStore.getItemAsync('stayLoggedIn');
      if (isChecked) {
        await SecureStore.setItemAsync('stayLoggedIn', 'false');
        stayLoggedIn = false;
      } else {
        await SecureStore.setItemAsync('stayLoggedIn', 'true');
        stayLoggedIn = true;
      }
      this.setState({
        isChecked:  stayLoggedIn
      })
      return;
    }

    if (isChecked) { return; }
    /*let typeName = Permissions[key];
    await Permissions.askAsync(typeName);
    let permission = await Permissions.getAsync(typeName)
    this.setState({
      isChecked: (permission.status == 'granted') ? true : false
    });
    if (permission.status == 'denied' || permission.status == 'undetermined') {
      Linking.openURL('app-settings:');
    }*/
  }

}
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  input:{
      height: 40,
      backgroundColor: 'rgba(225,225,225,0.2)',
      marginBottom: 10,
      padding: 10,
      color: '#fff'
  },
  buttonContainer:{
      backgroundColor: '#2980b6',
      paddingVertical: 15
  },
  buttonText:{
      color: '#fff',
      textAlign: 'center',
      fontWeight: '700'
  },
  closeButton: {
    alignSelf: 'flex-end',
    height: 50,
    width: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 35,
    marginRight: 15,
    padding: 2
  },
  closeButton__text: {
    backgroundColor: 'transparent',
    fontSize: 35,
    lineHeight: 35,
    color: '#000',
    textAlign: 'center',
  },
  activityText: {
    color: '#fff'
  },
  ionicons: {
    color: '#fff'
  },
  text: {
    color: '#fff'  
  },
  selectedTabTextStyle: {
    color: '#000'
  },
  label: {
    color: '#fff'
  },
  dealername: { 
    letterSpacing: 1, 
    color: 'rgba(0, 0, 0, 1)', 
    textAlign: 'center', 
    marginTop: 5, 
    fontSize: 25, 
    height: 25 
  },
  dealership: { 
    letterSpacing: 1, 
    color: 'rgba(0, 0, 0, 0.5)', 
    textAlign: 'center', 
    marginTop: 5, 
    fontSize: 15, 
    height: 15 
  },
  spendRewards: { 
    letterSpacing: 2, 
    backgroundColor: '#6fedce', 
    fontSize: 16, 
    lineHeight: 50, 
    height: 45, 
    paddingLeft: 50, 
    paddingRight: 50 
  },
  faqAnswers: { 
    letterSpacing: 0.5, 
    fontSize: 16, 
    marginRight: 5,
  }
});

const customHTMLElementModels = {
  strong: defaultHTMLElementModels.span.extend({
    contentModel: HTMLContentModel.block,
  }),
};

const DEFAULT_PROPS = {
  tagsStyles: { 
    'h3': { fontFamily: 'acumin-pro-condensed-bold', letterSpacing: 1, marginBottom: 15, fontSize: 22 },
    'p': { fontFamily: 'acumin-pro-condensed', letterSpacing: 1, marginBottom: 15, fontSize: 18 },
    'a': { fontFamily: 'acumin-pro-condensed', letterSpacing: 1, marginBottom: 15, fontSize: 18 },
    'div': { fontFamily: 'acumin-pro-condensed', letterSpacing: 1, marginBottom: 15, fontSize: 18 },
    'span': { fontFamily: 'acumin-pro-condensed', letterSpacing: 1, fontSize: 18 },
    'strong': { fontFamily: 'acumin-pro-condensed-bold', letterSpacing: 1, marginBottom: 15, fontSize: 18 }
  },
  classesStyles: {
    'faq': { fontFamily: 'acumin-pro-condensed', letterSpacing: 0.5, fontSize: 16, marginRight: 5 },
    'ul2': { marginTop: 20 }
  },
  //onLinkPress: (evt, href) => { Linking.openURL(href);  },
  contentWidth: Dimensions.get('window').width,
  systemFonts: [ ...defaultSystemFonts, 'acumin-pro-condensed', 'acumin-pro-condensed-bold' ],
  customHTMLElementModels: customHTMLElementModels
};

const tirePointValuesOld = [
  //{tireName: '491 Elite II', points: 25}, {tireName: 'American Elite', points: 100}, {tireName: 'Cruisemax', points: 25}, {tireName: 'D103', points: 25}, {tireName: 'D205', points: 25}, {tireName: 'D206', points: 25}, {tireName: 'D207 ZR', points: 25}, {tireName: 'D208 ZR', points: 25}, {tireName: 'D220', points: 25}, {tireName: 'D221', points: 25}, {tireName: 'D222', points: 25}, {tireName: 'D250', points: 25}, {tireName: 'D251', points: 25}, {tireName: 'D401', points: 100}, {tireName: 'D402', points: 100}, {tireName: 'D404', points: 50}, {tireName: 'D407', points: 100}, {tireName: 'D408', points: 100}, {tireName: 'D417', points: 25}, {tireName: 'D419', points: 25}, {tireName: 'D427', points: 100}, {tireName: 'D429', points: 100}, {tireName: 'D606', points: 100}, {tireName: 'D739 AT', points: 25}, {tireName: 'D803GP', points: 25}, {tireName: 'D908RR', points: 50}, {tireName: 'Elite 3', points: 100}, {tireName: 'Elite 4', points: 100}, {tireName: 'F20', points: 25}, {tireName: 'F24/ F24G', points: 25}, {tireName: 'Geomax AT81/AT81 RC', points: 50}, {tireName: 'Geomax MX33 (10", 12", 14", 16", and 17")', points: 25}, {tireName: 'Geomax MX33 (18", 19", and 21")', points: 50}, {tireName: 'Geomax MX3S (10", 12", 14", 16", and 17")', points: 25}, {tireName: 'Geomax MX3S (18", 19", and 21")', points: 50}, {tireName: 'Geomax MX11 (14" and 16")', points: 25}, {tireName: 'Geomax MX11 (18")', points: 50}, {tireName: 'Geomax MX12', points: 50}, {tireName: 'Geomax MX52 (10", 12", 14", 16", and 17")', points: 25}, {tireName: 'Geomax MX52 (18", 19", and 21")', points: 50}, {tireName: 'GT502', points: 100}, {tireName: 'K70', points: 25}, {tireName: 'K81/TT100', points: 25}, {tireName: 'K177', points: 25}, {tireName: 'K180', points: 25}, {tireName: 'K330', points: 25}, {tireName: 'K505', points: 25}, {tireName: 'K525', points: 25}, {tireName: 'K555/ K555J', points: 50}, {tireName: 'K591', points: 100}, {tireName: 'K630', points: 25}, {tireName: 'K700G/K701', points: 25}, {tireName: 'K750', points: 25}, {tireName: 'K850', points: 25}, {tireName: 'Scootsmart', points: 50}, {tireName: 'Sportmax Alpha-13', points: 25}, {tireName: 'Sportmax GPR-300', points: 50}, {tireName: 'Sportmax Q3', points: 100}, {tireName: 'Sportmax Q3+', points: 100}, {tireName: 'Sportmax Q4', points: 100}, {tireName: 'Sportmax Roadsmart', points: 25}, {tireName: 'Sportmax Roadsmart II', points: 25}, {tireName: 'Sportmax Roadsmart III', points: 100}, {tireName: 'Trailsmart', points: 100}, {tireName: 'TT92 Scooter', points: 25}, {tireName: 'TT93 GP', points: 25}
  {tireName: '491 Elite II', points: 100},{tireName: 'American Elite', points: 100},{tireName: 'Cruisemax', points: 100},{tireName: 'D103', points: 100},{tireName: 'D205', points: 100},{tireName: 'D206', points: 100},{tireName: 'D207 ZR', points: 100},{tireName: 'D208 ZR', points: 100},{tireName: 'D220', points: 100},{tireName: 'D221', points: 100},{tireName: 'D222', points: 100},{tireName: 'D250', points: 100},{tireName: 'D251', points: 100},{tireName: 'D401', points: 100},{tireName: 'D402', points: 100},{tireName: 'D404', points: 100},{tireName: 'D407', points: 100},{tireName: 'D408', points: 100},{tireName: 'D417', points: 100},{tireName: 'D419', points: 100},{tireName: 'D427', points: 100},{tireName: 'D429', points: 100},{tireName: 'D606', points: 100},{tireName: 'D739 AT', points: 100},{tireName: 'D803GP', points: 100},{tireName: 'D908RR', points: 100},{tireName: 'D952', points: 100},{tireName: 'Elite 3', points: 100},{tireName: 'Elite 4', points: 100},{tireName: 'F20', points: 100},{tireName: 'F24/ F24G', points: 100},{tireName: 'Geomax AT81/AT81 RC', points: 100},{tireName: 'Geomax MX33 (10", 12", 14", 16", and 17")', points: 100},{tireName: 'Geomax MX33 (18", 19", and 21")', points: 100},{tireName: 'Geomax MX11 (14" and 16")', points: 100},{tireName: 'Geomax MX11 (18")', points: 100},{tireName: 'Geomax MX12', points: 100},{tireName: 'Geomax MX52 (10", 12", 14", 16", and 17")', points: 100},{tireName: 'Geomax MX52 (18", 19", and 21")', points: 100},{tireName: 'GT502', points: 100},{tireName: 'K70', points: 100},{tireName: 'K81/TT100', points: 100},{tireName: 'K177', points: 100},{tireName: 'K180', points: 100},{tireName: 'K330', points: 100},{tireName: 'K505', points: 100},{tireName: 'K525', points: 100},{tireName: 'K555/ K555J', points: 100},{tireName: 'K591', points: 100},{tireName: 'K630', points: 100},{tireName: 'K700G/K701', points: 100},{tireName: 'K750', points: 100},{tireName: 'K850', points: 100},{tireName: 'Scootsmart', points: 100},{tireName: 'Sportmax Alpha-13', points: 100},{tireName: 'Sportmax GPR-300', points: 100},{tireName: 'Sportmax Q3+', points: 100},{tireName: 'Sportmax Q4', points: 100},{tireName: 'Sportmax Roadsmart', points: 100},{tireName: 'Sportmax Roadsmart II', points: 100},{tireName: 'Sportmax Roadsmart III', points: 100},{tireName: 'Trailsmart', points: 100},{tireName: 'TT92 Scooter', points: 100},{tireName: 'TT93 GP', points: 100}
];

const faq = [
  { height:  (Platform.OS == 'ios' ? 100 : 110), question: 'How long does it take to review my tire points?', answer: '<span class="faq">We typically try to get to your submissions within 3-5 business days. You’ll be notified within the app the instant we approve your tire sale and the points will be added to your profile.</span>' },
  { height:  (Platform.OS == 'ios' ? 100 : 110), question: 'What do i do if my submission is denied?', answer: '<span class="faq">We won’t leave you hanging. You can view why your submission was denied, correct the problem, then re-submit as a new invoice for approval.</span>' },
  { height:  (Platform.OS == 'ios' ? 140 : 150), question: 'How do I use reward points?', answer: '<span class="faq">You can redeem reward points in our Swag Store on the <a href="' + Constants.expoConfig.extra.websiteLinks.swagStore + '">______ Pro Dealer website</a>. We have a wide variety of items to choose from, including items for your dealership, hats, autographed memorabilia, distributor credits, and more!</span>' },
  { height:  (Platform.OS == 'ios' ? 90 : 110), question: 'Can I submit multiple receipts at once?', answer: '<span class="faq">Sure can - you can tap the camera button to batch receipts, then tap “Done” to review all of the invoice photos that you’ve taken.</span>' },
  { height: (Platform.OS == 'ios' ? 150 : 150), question: 'I’m having an issue with the app, who do I contact?', answer: '<span class="faq">If you notice a bug or see something not quite working right, send us a message at <a href="mailto:rewards@______prodealer.com">rewards@______prodealer.com</a>. Please include the model of your phone and the version of your mobile operating system to help us troubleshoot the issue.</span>' },
];

const pointsDisclaimerUpdatedOld = `
<div id="terms" class="disclaimerBox">
<h3>PRO DEALER REWARDS PROGRAM TERMS AND CONDITIONS</h3>  
<p><strong>Program Term:</strong>  Calendar year</p>   
<p><strong>Definitions: </strong><u>A ______ Pro Dealer</u> (“Pro Dealer”) is a dealer who is enrolled in the ______ Pro Dealer network and who accepts and adheres to the network terms and conditions.  A <u>Pro Dealer Employee</u>, (“Rewards Holder”) is a full or part time employee of a ______ Pro Dealer.</p>
<p>Pro Dealer employees earn points by taking several actions including but not limited to:  (1)  logging into the ______ Pro Dealer website, <a href="https://www.______prodealer.com">www.______prodealer.com</a>, (2) completing training modules, (3) selling ______ tires and uploading receipts of the sale, and (4) entering a Golden Ticket survey.</p>
<ul>
    <li><span>Uploaded receipts cannot be dated greater than 45 days from the upload date.</span></li>
    <li><span>Points accrue only during the term January 1, 2019 to November 30, 2019.</span></li>
    <li><span>Points Value:</span> 
        <ul class="ul2">
            <li><span>2,000 points earns $50 in rewards value.</span></li>
            <li><span>3,000 points earns $100 in rewards value.</span></li>
            <li><span>5,000 points earns $200 in rewards value.</span></li>
            <li><span>6,000 points earns $250 in rewards value.</span></li>
            <li><span>7,000 points earns $300 in rewards value.</span></li>
            <li><span>8,000 points earns $350 in rewards value.</span></li>
            <li><span>10,000 points earns $500 in rewards value.</span></li>
        </ul>
    </li>
    <li><span>Accumulated reward dollars will be paid in the form of a Visa prepaid card in denominations of $50, $100, $200, $250, $300, $350 and $500.</span></li>
    <li><span>Accumulated points will expire 30 days from period end. Periods are defined at <a href="https://www.______prodealer.com/members/points-manager/">https://www.______prodealer.com/members/points-manager/</a>. Rewards points must be redeemed before points expire on 12/31/19.</span></li>
</ul>
<p>Please allow 8-10 weeks for delivery of your Visa prepaid card.  ______ Motorcycle Tires (“Reward Sponsor”) reserves the right to substitute a check of equal value in lieu of Visa ® Prepaid Card at its sole discretion. Reward Sponsor is not responsible for noncomplying rewards submissions or for lost, late, illegible, postage-due or undeliverable mail. Noncomplying rewards submissions will not be honored, acknowledged or returned. All decisions made by Reward Sponsor (or its authorized representatives) relating to the validity of any submissions are final and binding.</p>
<p>Rewards will be in the form of a ______ Visa Prepaid Card. A Visa prepaid card is given to you as a reward and no money has been paid by you for the card. In the U.S. the card is issued by MetaBank®, Member FDIC, pursuant to a license from Visa U.S.A. Inc. In Canada, the Visa prepaid card is issued by Peoples Trust Company pursuant to a license by Visa, Int. VISA® is a registered trademark owned by Visa International Services Association. Cards may not be redeemed for cash and may not be re-loaded. Cards can be used everywhere Visa (debit) cards are accepted. Cards are valid for up to 6 months; unused funds will forfeit after the valid thru date. Card terms and conditions apply. Reward Sponsor is not responsible for cards that are lost, stolen, or balances not spent by the expiration date. Cards cannot be reissued or reactivated after expiration. Void where taxed, restricted or prohibited by law. This promotion is subject to all federal, state/provincial and local laws and/or municipal government regulations.</p>
<p><strong>Taxes:</strong> All federal, state and local taxes (including any sales taxes) associated with the receipt or use of rewards cards will be the sole responsibility of the Rewards Holder. If the total value of rewards cards issued within one calendar year exceeds $599, the Rewards Holder must also provide his or her social security number or other taxpayer identification number. Rewards Holders may receive an IRS form 1099 at the end of the calendar year if the total value of the rewards card (s) is within IRS guidelines.  A copy of such form will be filed with the IRS. Any additional costs relating to and incurred as a result of accepting rewards cards, are the sole responsibility of the Rewards Holder.</p>
<p><strong>General Release:</strong> By redeeming any rewards, you release ______ and its affiliated and successor corporations, their directors, officers, shareholders, employees and other agents, professional advisors, advertising and promotion agencies, service providers and ______ Dealers and Distributors from any liability whatsoever, and waive any and all causes of action, related to any claims, costs, injuries, losses, or damages of any kind arising out of or in connection with the rewards cards or the delivery, mis-delivery, acceptance, possession, use of or inability to use the rewards cards or any portion thereof (including, without limitation, claims, costs, injuries, losses and damages related to personal injuries, death, damage to or destruction of property, rights of publicity or privacy, defamation or portrayal in a false light, whether intentional or unintentional), whether under a theory of contract, tort (including negligence), warranty or other theory.</p>
<p><strong>Privacy Policy:</strong> ______ will not sell, trade or rent your information. <a href="https://www.______prodealer.com/disclosures/privacy-policy/">Click here</a> to view full our Privacy Policy.</p>
</div>
`;

const privacyPolicyOld = `
<div id="main-content" class="main-content">
  <h3>Privacy Policy</h3>
  <div class="flatpage_content">
    <strong>______ Legal Information and Privacy Policy</strong>
    <p>______ respects your privacy and is committed to keeping your personal information safe. Please read the following policy carefully for details.</p>
    <strong>Disclaimer</strong>
    <p>The information contained in this site is developed in the United States and is designed with the North American consumer in mind. Due to the fact that other world markets have different vehicles, laws and ______ product offerings, we suggest that you contact the ______ office in your area for specific information regarding products and fitments.</p>
    <p>______ is committed to protecting your on-line privacy while providing you with the most useful and enjoyable web experience possible. Information collected on this website is for internal use by ______ Motorcycle Tires only. On occasion, ______ may hold contests, giveaways and rebates that require the collection and storage of your personal information to be used for such events. If ______ sponsors such events with other companies, member’s personal information is likely to be released to participating companies and third-party administrators. Personal information will not be released to nonparticipating companies without the user’s consent, and ______ will request that those companies of such events uphold the privacy of the personal information. The information we receive depends on what you do when you visit our site.</p>
    <p>______ uses reasonable precautions to keep the information disclosed to us secure and to disclose such information only to third parties we believe to be responsible such as our distributors. However, we are not responsible for any breach of security or for any actions of any third parties that receive the information. ______ also links to a wide variety of other sites and contains advertisements of third parties. We are not responsible for their privacy policies or how they treat information about their users.</p>
    <p>______ will not sell, trade or rent your information.  ______ may use the information it has collected about you to send you information or materials about products, offers and news that ______ believes may interest you; however, ______ will provide you with an option to opt-out of receiving such materials.  ______ provides some of this Site’s services through contractual agreements with affiliates, service providers, and other third parties (collectively, the “Service Partners”).  Service Partners may use your personal information to operate this Site and to deliver services related to this Site.  The use of your personal information by ______ Service Partners is governed by the privacy policies of those Service Partners, and is not subject to ______’s control.</p>
    <strong>Obtaining your consent</strong>
    <p>By using our website, you give ______ permission to collect information about the pages served to you as an anonymous user for the purpose of calculating aggregate site statistics. If you send ______ any personal information via a form or e-mail, you authorize ______ to use information you provide to personalize the information we deliver to you and to use your demographic information when calculating aggregate customer data. You also give ______, our agents or third-party contractors permission to send you e-mails related to the tire products to which you have inquired about.</p>
    <p>Any changes to our privacy policy will be posted on this page so that you are always aware of what information we collect, how we use it, and under what circumstances we disclose it.</p>
    <p>If you have any questions or comments about the information presented here, please forward them to us: <a href="mailto:marketing@______motorcycletires.com">marketing@______motorcycletires.com</a>.</p>
  </div>
</div>
`;