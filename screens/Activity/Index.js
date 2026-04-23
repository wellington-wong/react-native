import React from 'react';
import { 
  Animated, 
  TouchableOpacity, 
  Platform, 
  StyleSheet, 
  Image,
  FlatList,
  Dimensions,
  View,
  ImageBackground,
  RefreshControl
} from 'react-native';
import { Button, Container, Center } from 'native-base';
import moment from 'moment';
import Constants from 'expo-constants'
import { tireModels, tireSizes } from '../../components/JsonData';
import { RebateHeader } from '../../components/Header';
import { xhr, _notifyH, is_dad } from '../../components/Helper';
import { ActivityIndicatorComp } from '../../components/ActivityIndicator';
import { decode as atob, encode as btoa } from 'base-64';
import { RebateCarousel, RebatePicker, RebateSearch } from '../../components/Activity/Form';
import { FontAwesome, FontAwesomeSolid } from '../../components/FontAwesome';
import { isIphoneX } from 'react-native-iphone-x-helper';
import { ModalComponent } from '../../components/Modal';
import { Rebates, PieChartComp, Legend, ActivitySubpage } from '../../components/Activity/Index';
import { Pending } from '../../components/ModalContent/Pending';
import PDFReader from 'rn-pdf-reader-js'
import * as SecureStore from 'expo-secure-store'
import { CameraPortalScreenEarn } from '../Earn/CameraPortalScreenEarn';
import KeyboardListener from 'react-native-keyboard-listener';
import { 
  AcuminProCondensed, 
  AcuminProCondensedLight,
  AcuminProCondensedSemiBold,
} from '../../components/StyledText';

const ios = Platform.OS == 'ios' ;
const actTabStyle = { backgroundColor: '#21e7b6', borderRadius: 50, justifyContent:'center', alignSelf: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowRadius: 20, shadowOpacity: 1.0, color: '#fff', height: 40 }
const defTabStyle = { backgroundColor: 'transparent', borderRadius: 50 }
const randomColor = [ '#fff', '#ffea00', '#21e7b6' ]
const pdfExt = ['pdf', 'PDF'];
const {height, width} = Dimensions.get('window')
export default class RebateScreen extends React.Component {
  _busy = false
  constructor(props) {
    super(props);
    this.state = {
      tireSizes: tireSizes.map(size => {
        return { value: size.name };
      }),
      pieData: this._processChart([ 0, 0, 0 ]),
      total: 0,
      pointTotals: { other: 0, rebTotal: 0, tire_sales: 0 },
      isLoading: true,
      tab1: actTabStyle,
      tab2: defTabStyle,
      tab3: defTabStyle,
      activeTab: 1,
      allPoints: [],
      allPointsPage: 1,
      totalPoints: '-',
      flatListReady: false,
      rebateOffers: [],
      rebates: [],
      rebatesStor: [],
      rebatesFilt: [],
      totals: {},
      hideClose: false, 
      showModal: false,
      ModalContent: <View />,
      tirePointsInit: [],
      showPdf: false,
      showActivitySub: false,
      country: '',
      dpdn: null,
      showCamera: false,
      ModalContentCamera: null,
      userid: null,
      chartHt: 0,
      animatedScrollYValue: new Animated.Value(1),
      keybOp: false,
      scrlPos: 0
    };
  }

  componentDidMount = async () => {
    let dpdn
    try {
      dpdn = await SecureStore.getItemAsync("dpdn")
    } catch(err) {
      _notifyH( email + ' - rebate activity: SecureStore ' + err, {}, r=>{})
      alert('The app has encountered an error and may not work properly.')
    }

    this.setState({
      country: await SecureStore.getItemAsync("country")?await SecureStore.getItemAsync("country"):'USA',
      dpdn: dpdn?dpdn:global.dpdn,
      userid: await SecureStore.getItemAsync("userid")
    })

    xhr(Constants.expoConfig.extra.endpoints.logTotals, ({ totals }) => {
      const { other: { sum: other }, rebate_submission, tire_sales: { sum: tire_sales } } = totals
      let rebTotal = 0
      Object.entries(rebate_submission).map( sum => {
        rebTotal += parseFloat(sum[1].sum)
      })
      let pointTotals = {
        other: other ? parseFloat(other) : 0,
        rebTotal,
        tire_sales: tire_sales ? parseFloat(tire_sales) :0
      }
      //let total = pointTotals.other + rebTotal + pointTotals.tire_sales
      let total = parseFloat(totals.balance)

      this.setState({
        pieData: this._processChart([ pointTotals.other/total, rebTotal/total, pointTotals.tire_sales/total ]),
        total, pointTotals,
        isLoading: false,
        totals
      })
    })

    this.props.navigation.addListener( 'didFocus', (obj) => this._trigRel(this.state.activeTab));
    this._trigRel()
   }

  render() {
    const { actTab, animatedScrollYValue, keybOp, pieData, tab1, tab2, tab3, tireSizes, total, pointTotals, activeTab, totals } = this.state;
    const { totalApproved, totalPoints, allPoints, allPointsPage, flatListReady, rebateOffers, rebates, rebatesStor } = this.state;
    const {  hideClose, showModal, ModalContent, ModalContentCamera, rebatesFilt, scrlPos, showActivitySub, showCamera, showModalCamera, showPdf } = this.state;

    const headerHeight = animatedScrollYValue.interpolate({
      inputRange: [0, 350],
      outputRange: [1, 0],
      extrapolate: 'clamp',
    });

    return ( <View style={{ flex: 1, backgroundColor: '#18191a' }}>{ this.state.isLoading && <ActivityIndicatorComp /> }
      <ImageBackground source={require('../../assets/images/______-rebate-dash.jpg')} style={{ flex: 1 }}>       
        <Animated.ScrollView 
          stickyHeaderIndices={[1]}
          onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: animatedScrollYValue } } }],{
              listener: ({ nativeEvent }) => {
                this._scrollCheck(nativeEvent)
              },
              useNativeDriver: true
            }
          )}
          scrollEventThrottle={100}
          alwaysBounceVertical={false}
          refreshControl={ <RefreshControl refreshing={false} onRefresh={ this._trigRel } /> }
          ref={r=>this.charScroll=r}
          onMomentumScrollEnd={ ({nativeEvent:{contentOffset:{y:scrlPos}}})=>this.setState({scrlPos}) }
        >
          <Animated.View style={{ width: '100%', backgroundColor: '#18191a', opacity: headerHeight }}
            onLayout={({nativeEvent:{layout:{height:chartHt}}}) => this.setState({ chartHt })} useNativeDriver={ true }
          >
            <View style={ styles.actSummary }>
              <Image source={ require('../../assets/images/activity-bg.jpg') } style={{ position: 'absolute', resizeMode: 'contain', width: '100%' }} />
              <PieChartComp pieData={ pieData } total={ total } />
              <View style={{ width: '80%', marginLeft: 20, flexDirection: 'row', marginTop: 30, marginBottom: 10, alignSelf: 'center', justifyContent: 'space-between' }}>
                <Center style={{ }}>
                  <Legend points={ pointTotals.tire_sales } text={ 'TIRE SALES' } icoCol={ '#21e7b6' } />
                </Center>
                <Container style={{ }}>
                  <Legend points={ pointTotals.rebTotal } text={ 'REBATES' } icoCol={ '#ffea00' } />
                </Container>
                <Center style={{ }}>
                  <Legend points={ pointTotals.other } text={ 'OTHER' } icoCol={ '#fff' } />
                </Center>
              </View>
            </View>
          </Animated.View>

          <View style={{ backgroundColor: '#000', marginBottom: 30, paddingTop: 17.5, paddingBottom: 17.5 }}>
            <View style={{ width: '90%', flexDirection: 'row', alignSelf: 'center', justifyContent: 'space-evenly' }}>
              <Center style={{ }}>
                <Button onPress={ e => this._switchTab(1) } style={[ tab1]}>
                  <AcuminProCondensed style={[ styles.tabs, { paddingTop: ios?2:0, color: activeTab==1?'#000':'#555', width: '100%' }]}>______ Dollars</AcuminProCondensed>
                </Button>
              </Center>
              <Container style={{ }}>
                <Button onPress={ e => is_dad(this._switchTab.bind(this, 2)) } style={ tab2 }>
                  <AcuminProCondensed style={[ styles.tabs, { paddingTop: ios?2:0, color: activeTab==2?'#000':'#8f8f8f', width: '100%' }]}>Rebates</AcuminProCondensed>
                </Button>
              </Container>
              <Center style={{ }}>
                <Button onPress={ e => this._switchTab(3) } style={ tab3 }>
                  <AcuminProCondensed style={[ styles.tabs, { paddingTop: ios?2:0, color: activeTab==3?'#000':'#8f8f8f', width: '100%' }]}>Tire Sales</AcuminProCondensed>
                </Button>
              </Center>
            </View>
          </View>

          { activeTab==1 && <View>
            <View style={{ flex: 1 }}>
              <View 
              style={{ top: -20 }} 
              keyboardShouldPersistTaps='always' 
              >
                { allPoints.map((item, index) => this._renderItemAll(item, index) )}
                {/*<FlatList
                  data={allPoints}
                  
                  renderItem={({item, index}) => this._renderItemAll(item, index)}
                  keyExtractor={({key}, index) => key.toString()}
                  style={{ marginBottom: 80 }}
                  indicatorStyle='white'
                  //onEndReached={ e => flatListReady ? this.getAllPoints.bind(this, (allPointsPage + 1)) : null }
                  //onEndReachedThreshold={ 0.5 }
                />*/}
              </View>
            </View>
            </View>}

          { activeTab==2 && <View style={{ marginBottom: keybOp?500:0 }} >
            <View style={{ height: 300, marginBottom: 10 }}>
              <View style={{ transform: [{rotateZ: '-90deg'}], position: 'absolute', width: 285, left: ios?-115:-117, top: ios?114:118, backgroundColor: '#121717', padding: 10, paddingTop: 15, paddingBottom: 15, zIndex: 999 }}>
                <AcuminProCondensedSemiBold style={{ fontSize: 15, left:0, letterSpacing: 3, color: '#21e7b6', paddingTop: ios ? 5 : 0, alignSelf: 'center' }}>REBATE SUMMARY</AcuminProCondensedSemiBold>
              </View>
              <RebateCarousel rebateOffers={ rebateOffers } totals={ totals } />
            </View>
            <View>
              {true && <View style={{ backgroundColor: '#596061', justifyContent: 'center', flexDirection: 'row', zIndex: 99 }}>     
                <RebateSearch trigSer={ this._rebSer } />
                <RebatePicker rebOffers={ rebateOffers } rebPcked={ id=>this.setState({ rebates: (rebatesFilt.length?rebatesFilt:rebatesStor).filter(r=>r.rebate_id==id) }) } />
              </View> }
              <Rebates rebates={ rebates } pendingAct={ rebate => { !rebate.web_id ? this.setState({ ModalContent: <Pending rebate={ rebate } leftAct={ () => this.setState({ showModal: false }) } />, hideClose: true, showModal: true }) : {}} } />
            </View>
          </View>}

          { activeTab==3 && <View>
            <View>
              <View style={{ flex: 1 }}>
                <View 
                style={{ top: -10 }} 
                keyboardShouldPersistTaps='always' 
                >
                  { this.state.tirePointsInit.map((item, index) => this._renderItem(item, index) )}
                  { /*<FlatList
                    data={this.state.tirePointsInit}
                    renderItem={({item, index}) => this._renderItem(item, index)}
                    keyExtractor={({id}, index) => id}
                    style={{ marginBottom: 80 }}
                    indicatorStyle='white'
                    //onEndReached={ this._loadMoreTirePoints.bind(this, (this.state.cursor + 1)) }
                    //onEndReachedThreshold={ 0 }
                  />*/}
                </View>
              </View>
            </View>
          </View>}
        </Animated.ScrollView>
        <ModalComponent type={ 1 } hideClose={ hideClose } showModal={ showModal } closeModal={ e => this.setState({ showModal: false }) } showPdf={ showPdf }>
          { ModalContent } 
        </ModalComponent>
        <ModalComponent hideClose={ true } showModal={ false }>
          { ModalContentCamera }
        </ModalComponent>
      </ImageBackground>      
      <KeyboardListener onWillShow={ ()=>this.setState({ keybOp: true }, ()=>ios?this.charScroll.scrollTo({y: this.state.chartHt+175}):{})} onWillHide={ ()=>this.setState({ keybOp: false })} />
    </View>)
  }

  navigate = (route, params) => {
    const { navigate } = this.props.navigation;
    navigate(route, params);
  }

  _processChart = data => {
    return data.filter((value) => value > 0)
    .map((value, index) => ({
        value,
        svg: {
            fill: randomColor[index],
            //onPress: () => console.log('press', index),
        },
        key: `pie-${index}`,
        arc: { padAngle: 0 }
    }))
  }

  _switchTab = async i => {
    const { chartHt, country, dpdn, isLoading, userid } = this.state;
    let tabName = 'tab' + i

    if (isLoading) return false;
    this.setState({
      isLoading: true,
      tab1: defTabStyle,
      tab2: defTabStyle,
      tab3: defTabStyle,
      [tabName]: actTabStyle,
      activeTab: i
    })
    
    this._trigRel(i, ()=>{})
  }

  getAllPoints = (getPage, callback) => {
    const { allPointsPage, allPoints, isLoading, totalPoints } = this.state;
    if (this._busy) return
    this._busy = true

    this.setState({
      isLoading: true,
    }, function(){});
      
    xhr(Constants.expoConfig.extra.endpoints.points + '?page=' + (!getPage ? allPointsPage : getPage), ({ results }) => {
      //console.log('responseJson', results)
      results.map((item, index) => {
        
        results[index].key = index + '-' + (getPage ? getPage : 0);
        if (!item.id) {
          results[index].id = `resetId-${Math.floor(Math.random() * 1000)}-${item.time}`;    
        }
      })
      this.setState({
        isLoading: false,
        //allPoints: responseJson.slice(0, 25),
        allPoints: (getPage ? [...allPoints, ...results] : results),
        totalPoints: (!getPage ? results[0].balance : totalPoints),
        allPointsPage: (!getPage ? allPointsPage : getPage)
      }, function(){})
      this._busy = false
      callback?callback():null
    })

  }
  _renderItemAll = (item, index) => {
    return (
      <View key={index} style={{ marginBottom: 5, flexDirection: 'row', backgroundColor: '#18191a', paddingLeft: 15 }}>        
          <View style={{ marginLeft: 15, justifyContent: 'center', marginTop: 15, marginBottom: 15, width: '55%' }}>
            <AcuminProCondensedLight style={{ color: 'rgba(254, 254, 254, 0.6)', marginTop: (Platform.OS == 'android' ? 0 : 7) }}>{ moment.unix(item.time).format('MM/DD/YY') }</AcuminProCondensedLight>
            <AcuminProCondensedLight style={{ color: 'rgba(254, 254, 254, 1)', fontSize: 17 }}>{ this._process(item) }</AcuminProCondensedLight>
          </View>
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: (Platform.OS == 'android' ? 0 : 7) }}>
              <AcuminProCondensedLight style={{ color: 'rgba(255, 255, 255, 0.4)', letterSpacing: 1, fontSize: 17 }}>{item.balance}</AcuminProCondensedLight>
          </View>        
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' }}>
              <AcuminProCondensedLight style={{ color: (item.creds > 0 ? '#6fedce' : '#fff' ), fontSize: 25, height: 25, marginTop: (Platform.OS == 'android' ? 0 : 5) }}>{ (item.creds <= 0) ? item.creds : '+' + item.creds }</AcuminProCondensedLight>
          </View>        
      </View>
    );
  }

  _renderItem = (item, index) => {
    let additionalPoints = item.extra_tires.map((extraTire, index) => {            
      return parseFloat(extraTire[2]) || 0;
    }); 
    let tirePoint = (parseFloat(item[32]) || 0) + (parseFloat(item[33]) || 0) + (parseFloat(additionalPoints.reduce((a, b) => a + b, 0)) || 0);
    return <TouchableOpacity key={index} onPress={this._activitySubpage.bind(this, item)}>
      <View style={{ marginBottom: 5, flexDirection: 'row', backgroundColor: '#18191a', paddingLeft: 15 }}>        
          { (pdfExt.indexOf(item['24'].split('.').pop()) < 0) && (<Image source={{ uri: item['24'] }} style={{ width: 65, height: 50, marginTop: 10, marginBottom: 10 }} />) }
          { (pdfExt.indexOf(item['24'].split('.').pop()) > -1) && (<Image style={{ height: 50, width: 50, marginTop: 10, marginBottom: 10, marginLeft: 12 }} source={ require('../../assets/images/pdf-file.png') } />) }
          <View style={{ marginLeft: 15, justifyContent: 'center', paddingTop: 10, paddingBottom: 10, width: ios?'42.5%':'42.5%' }}>
            <AcuminProCondensedLight style={{ color: 'rgba(254, 254, 254, 0.6)', marginTop: (Platform.OS == 'android' ? 0 : 7) }}>{ moment(item.date_created, ['YYYY-MM-DD']).format('MM/DD/YY') }</AcuminProCondensedLight>
            <AcuminProCondensedLight style={{ color: 'rgba(254, 254, 254, 1)', fontSize: 17 }}>{ (typeof item.entry === 'string') ? item.entry : (item[34] ? '$50 VISA Gift Card Promo' : ('Invoice #' + (item[23] ? item[23] : 0 ) + ' Tire sale')) }</AcuminProCondensedLight>
          </View>
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <FontAwesome name="angle-right" style={{ color: 'rgba(254, 254, 254, 0.23)', marginTop: 0 }} size={25}></FontAwesome>
          </View>        
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000', paddingRight: 15, paddingLeft: ((height < 600) ? 0 : 15) }}>
            {(item.review_status == 'approved') &&
              <AcuminProCondensedLight style={{ color: ((item.review_status == 'approved') ? '#6fedce' : '#fff' ), fontSize: 25, height: 25, marginTop: (Platform.OS == 'android' ? 0 : 5) }}>{ '+' + tirePoint }</AcuminProCondensedLight>
            }{(item.review_status != 'approved') &&
              <FontAwesome name={'exclamation-circle'} color={'#fedb1b'} size={30} />
            }
          </View>        
      </View>
    </TouchableOpacity>
  }

  _process = (item) => {
    //console.log(item);
    let formats = ['%order_id%', '%plural%'];
    let substitution = ['ref_id', '______ DOLLARS'];

    return (typeof item.entry === 'string') ? item.entry.replace('%order_id%', item.ref_id).replace('%plural%', 'Points') : (item.entry[34] ? '$50 VISA Gift Card Promo' : ('Invoice #' + (item.entry[23] ? item.entry[23] : 0 ) + ' Tire sale'));
  }

  _scrollCheck = (nativeEvent) => {    
    if (isCloseToBottom(nativeEvent)) {
      switch (true){
        case (this.state.activeTab == 1):
          this.getAllPoints(this.state.allPointsPage + 1)
          break;
      }
    }
  }

  _getPoints = async (callback) => {
    //let cred = 'TCatone' + ':' + 'e&x$u!lts321!';
    let cred = await SecureStore.getItemAsync("email") + ':' + await SecureStore.getItemAsync("password");
    fetch(Constants.expoConfig.extra.endpoints.mySubmissions, {
      method: 'get', 
      headers: new Headers({
        'Authorization': 'Basic '+ btoa(cred), 
      })
    })
    .then((response) => response.json())
    .then((responseJson) => {
      //console.log(responseJson);
      let tirePoints = [];
      let totalTirePoints = 0;
      let totalApproved = 0;
      // Process tirepoints and all points
      responseJson.entries.map((item, i) => {
        //console.log(i + '' + item.id, item[24]);
        if ((item.review_status == 'approved' || item.review_status == 'denied') && moment().year() == moment(item.date_created, ['YYYY-MM-DD']).year()) {
          tirePoints.push(item);
        }
        if (item.review_status == 'approved' && moment().year() == moment(item.date_created, ['YYYY-MM-DD']).year()) {
          //console.log('item.extra_tires', item.extra_tires);
          if (item[17] == "QR Certificate") { item.entry = '$50 VISA Gift Card Promo'; }
          let additionalPoints = item.extra_tires.map((extraTire, index) => {            
            return parseFloat(extraTire[2]) || 0;
          }); 
          totalTirePoints +=  (parseFloat(item[32]) || 0) + (parseFloat(item[33]) || 0) + (parseFloat(additionalPoints.reduce((a, b) => a + b, 0)) || 0);
        }
      });
      this.setState({
        //allPoints: responseJson.slice(0, 25),
        tirePoints,
        tirePointsInit: tirePoints.slice(0, this.state.tireChunk),
        totalTirePoints,
        totalApproved,
        isLoading: false
      }, function(){this.getAllPoints();});     
      callback?callback():null      
    })
    .catch((error) => {
      console.error(error);
    });

  }

  _activitySubpage = (item) => {
    this.setState({
      //activitySubpage,
      showModal: true,
      showModalCamera: false,
      showActivitySub: true,
      item: item,
      showPdf: false,
      hideClose: false,
      ModalContent: <View style={{ backgroundColor: (isIphoneX() ? '#18191a' : '#2c2d2f'), flex: 1 }}>
        <ActivitySubpage 
          showPdf={this._showPdf} 
          item={item} 
          _navigate={this._navigate} 
          toggleModal={this.toggleModal} 
          openCam={ () => this.setState({ hideClose: true, ModalContent: <CameraPortalScreenEarn goBack={ this._hideCam } _goToHome={ this._hideCam } />, showCamera: true }) }>
        </ActivitySubpage>
      </View>
    });
  }

  _showPdf = (uri) => {    
    this.setState({
      pdfUri: uri,
      showActivitySub: false,
      showModalCamera: false,
      showPdf: true,
      ModalContent: <PDFReader
        source={{
          uri
        }}
      />
    });
  }

  _hideCam = () => {
    this.setState({ ModalContent: null, ModalContentCamera: null, showCamera: false, showModal: false })
  }

  _trigRel = (i, callback) => {
    const { activeTab } = this.state
    let index = i?i:activeTab

    this.setState({ isLoading: true })
    switch (true){
      case (index==1):
        this.getAllPoints(null, callback)
        break
      case (index==2):
        this._getRebates(callback)
        break
      case (index==3):
        this._getPoints(callback)
        break
    }
  }

  _getRebates = async(callback) => {
    const { country, dpdn, isLoading, userid } = this.state;
    //if (!dpdn) return this.setState({ isLoading: false }, () => alert('There was a problem loading your rebate offers. Please contact your ______ representative. \nError code: d10'))
    if (!dpdn) this._notify(await SecureStore.getItemAsync("email"))
    
    let formData = new FormData()
    let formData2 = new FormData()
    formData.append("action", "active_rebate_offers")
    formData2.append("action", "dealer_rebate_submissions")
    formData2.append("userid", userid)
    formData2.append("dpdn", dpdn)    
    
    xhr(Constants.expoConfig.extra.endpoints.dmtAjax, (rebateOffers) => {
      this.setState({
        rebateOffers: rebateOffers.filter(r => r.country.toUpperCase() == country.toUpperCase())
      }, function(){})
      this._busy = false
    }, {}, formData, 'POST', { name: 'x-from', value: 'dppapp' }, true)
    
    xhr(Constants.expoConfig.extra.endpoints.dmtAjax, (rebates) => {
      this.setState({
        rebates, rebatesStor: rebates,
        isLoading: false
      }, function(){})
      this._busy = false
      callback?callback():null
    }, {}, formData2, 'POST', { name: 'x-from', value: 'dppapp' }, true)
  }

  _notify = ( email, message ) => {
    _notifyH( email + ' - d10 activity rebates', {message}, r=>{
      console.log('_notify', email + ' - d10 activity rebates')
    })
  }

  _rebSer = q => {//return alert(q)
    const { rebates, rebatesStor } = this.state
    
    let results = [];    
    let objects = !q?rebatesStor:this.state.rebates
    let toSearch = q.toLowerCase()    
    
    for(var i=0; i<objects.length; i++) {
      //console.log('JSON.stringify(objects[i])', JSON.stringify(objects[i]))
      let stringObj = objects[i].first_name + ' ' + objects[i].last_name + ' ' + objects[i].invoice
      //Object.values(objects[i]).map(obj => {
        if(stringObj.toLowerCase().indexOf(toSearch)!=-1) {
          results.push(objects[i]);
        }
     // })
    }
    
    this.setState({ rebates: [ ...new Set(results) ], rebatesFilt: [ ...new Set(results) ] }) 
  }

}

const isCloseToBottom = ({layoutMeasurement, contentOffset, contentSize}) => {
  const paddingToBottom = 100;
  return layoutMeasurement.height + contentOffset.y >=
    contentSize.height - paddingToBottom;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  content: {
    flex: .75,
  },
  rebateWrapper: {
    flex: 1,
    borderWidth: 1
    
  },
  rebateSwiper: {
  },
  slide: {
    width: '80%',
    alignSelf: 'center'
  },
  tirePicker: {
  },
  acuminFormat: {
    letterSpacing: 2    
  },
  tabs: {
    fontSize: ios?18:16, 
    paddingLeft: 10, 
    paddingRight: 10
  },
  actSummary: { 
    width: '90%', 
    alignSelf: 'center', 
    justifyContent: 'center', 
    marginBottom: ios?40:10, 
    marginTop: 35, 
    paddingBottom: 10, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 10 }, 
    shadowRadius: 20, 
    shadowOpacity: 1.0 
  }
});
