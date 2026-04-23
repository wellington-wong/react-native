import React from 'react';
import { 
  TouchableOpacity, 
  Platform, 
  StyleSheet, 
  Image,
  ScrollView,
  Dimensions,
  Text,
  View,
  ImageBackground
} from 'react-native';
import Constants from 'expo-constants'
import { ActivityIndicatorComp } from '../../components/ActivityIndicator'
import Carousel from 'react-native-snap-carousel'
import { FontAwesome } from '../../components/FontAwesome'
import { ModalComponent } from '../../components/Modal'
import { isIphoneX } from 'react-native-iphone-x-helper'
import AnimateNumber from 'react-native-animate-number'
import * as SecureStore from 'expo-secure-store'
import { StatusBar } from 'expo-status-bar'
import { decode as atob, encode as btoa } from 'base-64'
import moment from 'moment'
import { RebateButton as Button } from '../../components/Earn/Form'
import { LinearGradient } from 'expo-linear-gradient'
import { Video } from 'expo-av'
import { News } from '../../components/ModalContent/News';
import { xhr, _notifyH, is_dad } from '../../components/Helper';
import { CameraPortalScreenEarn } from '../Earn/CameraPortalScreenEarn';
import { TirePointsFaq } from '../../components/ModalContent/TirePointsFaq';
import { Submission } from '../../components/ModalContent/Submission';
import { GoldenTicket } from '../../components/ModalContent/GoldenTicket';
import { Contact } from '../../components/ModalContent/Contact';
import { MarginCalculator } from '../../components/ModalContent/MarginCalculator';
import { Troubleshoot } from '../../components/ModalContent/Troubleshoot';
import { 
  AcuminProCondensed, 
  AcuminProCondensedBold,
  AcuminProCondensedLight,
  AcuminProCondensedSemiBold,
  AcuminProCondensedBlack
} from '../../components/StyledText';

const { width: ViewportWidth, height: ViewportHeight } = Dimensions.get('window');
const preview = require('../../assets/images/______-loader.gif');
const ios = Platform.OS == 'ios' ;
const pdfExt = ['pdf', 'PDF'];
export default class HomeScreen extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      email: null,
      password: null,
      pushToken: null,
      showModal: false,
      modalContent: <View />,
      totalPoints: 0,
      interval: 10,
      isLoading: false,
      dealerFirstName: '',
      dealerLastName: '',
      dealershipName: '',
      tirePoints: '-',
      approved: '-',
      pending: '-',
      tirePointItems: [],
      tirePointItemsCopy: [],
      ModalContentCamera: <View />,
      ModalContentReb: <View />,
      ModalContentShowUpload: false,
      news: []
    };
  }

  componentDidMount = async () => {
    await SecureStore.setItemAsync('allowAutoLogin', 'true');
    this.setState({
      totalPoints: 0,
      dealerFirstName: await SecureStore.getItemAsync("dealerFirstName"),
      dealerLastName: await SecureStore.getItemAsync("dealerLastName"),
      dealershipName: await SecureStore.getItemAsync("dealershipName"),
      email: await SecureStore.getItemAsync("email"),
      password: await SecureStore.getItemAsync("password"),
      pushToken: await SecureStore.getItemAsync("pushToken"),
      country: await SecureStore.getItemAsync("country")
    });
    this._getRecentActivity();
    this._getNews()
  }

  render() {
    const { country, dealerFirstName, dealershipName, news, ModalContentCamera, ModalContentReb, ModalContentTroubleshoot } = this.state
    const { interval, modalContent, showModal, showSlideModal, totalPoints } = this.state
    const isCloseToBottom = ({layoutMeasurement, contentOffset, contentSize}) => {
      const paddingToBottom = 500;
      return layoutMeasurement.height + contentOffset.y >=
        contentSize.height - paddingToBottom;
    }

    return (
      <View style={{ flex: 1, backgroundColor: '#18191a' }}>{ this.state.isLoading && <ActivityIndicatorComp /> }
        <StatusBar style={ 'light' } />
        <ImageBackground source={require('../../assets/images/______-rebate-dash.jpg')} style={{ flex: 1 }}>  
          <ScrollView style={{ }} >
            <View>
              <Video source={require('../../assets/rewards-app-intro.mp4')} rate={1.0} volume={0.0}
                isMuted={true} resizeMode={ "cover" } shouldPlay={true} isLooping={true}
                onError={(e) => console.log(e)} style={[styles.homeBg, {width: '100%', height: (isIphoneX() ? 400 : 400) }]}
              />
              <View style={{ height: (isIphoneX() ? 400 : 400) }}>
                <View style={{ alignItems: 'center', marginTop: 95 }}>
                  <Image style={{ height: 50 }} source={ require('../../assets/images/home-logo-3x.png') } resizeMode='contain' />
                  <AcuminProCondensedLight style={{ letterSpacing: 10, color: '#6fedce', fontSize: 80, marginTop: 10 }}>
                    <AnimateNumber value={totalPoints} countBy={Math.floor(totalPoints/15)} interval={interval} onFinish={(val) => {}} timing={'easeIn'} formatter={(val) => { return parseFloat(val).toFixed() }} />
                  </AcuminProCondensedLight>
                  <AcuminProCondensedSemiBold style={[ styles.dealerShip, { fontSize: 16, letterSpacing: 3 } ]}>{ dealerFirstName&&dealerFirstName.toUpperCase() } @ { dealershipName }</AcuminProCondensedSemiBold>
                  <Button text={ <View style={{ flexDirection: 'row', paddingTop: 5, paddingBottom: 5 }}>
                      <AcuminProCondensedBlack style={{ fontSize: 16, letterSpacing: 2, paddingTop: ios ? 5 : 0 }}>  VIEW ACTIVITY  </AcuminProCondensedBlack>
                      <FontAwesome style={{ color: '#000', alignSelf: 'center' }} name={'arrow-right'} size={16}></FontAwesome>
                    </View> }
                    action={ () => this._navigate('ACTIVITY') } style={{ backgroundColor: '#fff', marginTop: 20 }}
                  />
                </View>
              </View>
            </View>
            <View>
              <HomeSectionTitle text1={ 'EARN' } text2={ '______ DOLLARS' } wrapBg={ '#18191a' } dotBg={ '#21e7b6' } />
              <HomeCarousel type={ 0 } height={ 175 } ernAct={ i=>!i?this._tirInv():(i==1?is_dad(this._submission):is_dad(this.goldenTicket))} />
            </View>
            <View style={{ marginBottom: 40, paddingTop: 20 }}>
              <LinearGradient colors={[ '#18191a', '#18191a', 'transparent' ]} style={ styles.linGrad } />
              <HomeSectionTitle text1={ 'TOOLS' } text2={ 'FOR PRO DEALERS' } dotBg={ '#fedb1b' } />
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', width: '95%', alignSelf: 'center' }}>
                {[['margins', <MarginCalculator closeModal={ ()=>this.setState({showSlideModal: false}) } />], 
                  ['feedback', <Contact closeModal={ ()=>this.setState({showSlideModal: false}) } />], 
                  ['faq', <TirePointsFaq leftAct={ ev => this.setState({ showSlideModal: false }) } goToActivity={ () => this.navigate('ActivityStack') } />], 
                  ['contact', <Contact closeModal={ ()=>this.setState({showSlideModal: false}) } />]].map((tool, i) => <Tools country={ country } tool={ tool } key={ i } i={ i } navigate={ this._navigate } sldModOpn={ e => this.setState({ showSlideModal: true, modalContent: e }) } />)}
              </View>
              <Button 
                text={ <View style={{ flexDirection: 'row', paddingTop: 5, paddingBottom: 5 }}>
                    <AcuminProCondensedBlack style={{ fontSize: 16, letterSpacing: 3, paddingTop: ios ? 5 : 0 }}>FIND TIRE FITMENTS</AcuminProCondensedBlack>
                    <Image style={{ height: 25, position: 'absolute', left: ios?-60:-55, top: ios?7.5:3 }} source={ require('../../assets/images/tire-fitments-ico.png') } resizeMode={ 'contain' } /> 
                  </View> }
                action={ () => alert('We are currently updating our tire fitments - check back in a few months!') }
                style={{ backgroundColor: '#fedb1b', marginTop: 30 }}
              />
            </View>
            <View style={{ height: 300 }}>
              <View style={{ height: '100%', width: '100%', position: 'absolute' }}>
                <Image style={{ width: ViewportWidth, height: ViewportWidth/0.757 }} source={ require('../../assets/images/news-home-bg.jpg') } resizeMode='contain' />
              </View>
              <HomeSectionTitle text1={ 'A WORD' } text2={ 'FROM ______' } dotBg={ '#21e7b6' } />
              {news.length?<HomeCarousel type={ 1 } height={ 250 } news={ news } showNews={ obj=>this.setState(obj) } closeModal={ ()=>this.setState({showSlideModal: false}) } />
              :<AcuminProCondensedSemiBold style={{ color: '#fff', letterSpacing: 2, textAlign: 'center' }}>Loading News...</AcuminProCondensedSemiBold>}
            </View>
          </ScrollView>
        </ImageBackground>
        <ModalComponent type={ 1 } hideClose={ true } showModal={ showSlideModal }>
          { modalContent }
        </ModalComponent>
        <ModalComponent hideClose={ true } showModal={ showModal }>
          { ModalContentReb }
          { ModalContentCamera }
          { ModalContentTroubleshoot }
        </ModalComponent>
      </View> 
    )
  }

  _getRecentActivity = () => {
    let cred = this.state.email + ':' + this.state.password;
    fetch(Constants.expoConfig.extra.endpoints.mySubmissions, {
      method: 'get', 
      headers: new Headers({
        'Authorization': 'Basic '+ btoa(cred), 
      })
    })
    .then((response) => response.json())
    .then( async (responseJson) => {
      let tirePointItems = [];
      
      // Go to login when fetch request fails
      if (typeof responseJson === 'undefined' || typeof responseJson.entries === 'undefined') { 
        await SecureStore.deleteItemAsync('stayLoggedIn');   
        await SecureStore.deleteItemAsync('email');   
        await SecureStore.deleteItemAsync('password');   
        //this._navigate('LoginStack'); 
        return;
      }
      if (responseJson.message != undefined) {} else {
        this.setState({
          totalPoints: responseJson.user_points.replace(',', ''),
          dealershipName: (responseJson.entries[0] ? responseJson.entries[0][9] : '')
        });
        await SecureStore.setItemAsync('dealershipName', (responseJson.entries[0] ? responseJson.entries[0][9] : ''));
      }
      this.setState({ isLoading: false });
    })
    .catch((error) => {
      console.error(error);
    });
  } 

   _navigate = (route) => {
    this.props.navigation.navigate(route);
  }

  _getNews = () => {
    xhr(Constants.expoConfig.extra.endpoints.news+'?_embed', news => {
      //news.map(n=>console.log(n.id, n.title))
      //console.log(news)
      this.setState({ news: news.filter(n=>n.title.rendered&&n.content.rendered) });
    }, {}, null, 'GET', { name: 'x-from', value: 'dppapp' })
  }

  _getContrastYIQ = hexcolor => {
    var r = parseInt(hexcolor.substr(0,2),16);
    var g = parseInt(hexcolor.substr(2,2),16);
    var b = parseInt(hexcolor.substr(4,2),16);
    var yiq = ((r*299)+(g*587)+(b*114))/1000;
    return (yiq >= 128) ? 'black' : 'white';
  }

  _submission = () => {
    this.setState({
      ModalContentReb: <Submission ref={ r=>this.submission=r} donRebUp={ ()=>this.setState({ ModalContentCamera: null }) } leftAct={ () => this._hideModal() } troubleshoot={ this._troubleshoot } upload={ this._upload } />, 
      showModal: true,
      ModalContentCamera: <View />,
    })
  }

  goldenTicket = () => {
    this.setState({
      modalContent: <GoldenTicket closeModal={ ()=>this.setState({showSlideModal: false}) } />, 
      showSlideModal: true
    })
  }

  _tirInv = () => {
    this.setState({ 
      showModal: true, 
      ModalContentCamera: <CameraPortalScreenEarn goBack={ ev => this.setState({ ModalContentCamera: null, showModal: false }) } _goToHome={ r => this.setState({ ModalContentCamera: null, showModal: false }) } />,
      ModalContentReb: <View />
    })
  }
  
  _hideModal = () => {
    this.setState({ showModal: false })
  }

  _upload = () => {
    this.setState({
      ModalContentCamera: <View style={{ height: '100%' }}>
        <CameraPortalScreenEarn type={ 1 } _success={ files => this.setState({ ModalContentCamera: <View /> }, ()=>this.submission._submitRebate(files)) /*this._submitRebate(files)*/ } goBack={ ev => this.setState({ ModalContentCamera: <View />, showModal: true }) } _goToHome={ ev => this.setState({ ModalContentCamera: null }) } />
      </View>, 
    })
  }

  _troubleshoot = (formVal) => {
    this.setState({
      ModalContentTroubleshoot: <View style={{ height: '100%' }}><Troubleshoot formVal={ formVal } rightAct={ ()=>this.setState({ ModalContentTroubleshoot: <View /> }) } /></View>
    })
  }

}

class HomeSectionTitle extends React.Component {
  render() {
    const { text1, text2, wrapBg, dotBg } = this.props
    return (
      <View style={{ backgroundColor: wrapBg, flexDirection: 'row', alignItems: 'center', paddingLeft: 20, padding: 10 }}>
        <View style={{ height: 10, width: 10, backgroundColor: dotBg, borderRadius: 20, marginRight: 20 }}></View>
        <Text style={{ paddingTop: ios?5:0 }}>
          <AcuminProCondensedSemiBold style={{ color: '#fff', fontSize: 18, letterSpacing: 2 }}>{ text1 }</AcuminProCondensedSemiBold>
          <AcuminProCondensed style={{ padding: 10, color: '#b9b9b9', fontSize: 18, letterSpacing: 2 }}> { text2 }</AcuminProCondensed>
        </Text>
      </View>
    )
  }
}

class HomeCarousel extends React.Component {
  render() {
    const { height, news, type } = this.props
    return (
      <View style={{ backgroundColor: !type?'#1e1f20':'transparent', height: height, justifyContent: 'center', top: !type?0:-20 }}>                
        <View style={{ }}>
          <Carousel 
            ref={ (c) => this._earnCar = c }
            data={!type?[ 'SELL TIRES', 'SUBMIT REBATES', 'SUBMIT GOLDEN TICKET' ]:news}
            renderItem={ item=>this._renderItm(item) }
            sliderWidth={ ViewportWidth }
            itemWidth={ !type?165:ViewportWidth-100 }
            windowSize={ 1 }
            inactiveSlideScale={1}
            inactiveSlideOpacity={1}
            useScrollView={ true }
            onSnapToItem={(index) => { /**/ }}
            layout={'default'}
            contentContainerCustomStyle={{ left: !type?(ios?-110:-80):-30 }}
            slideStyle={{ marginRight: !type?0:10 }}
          />
        </View>
      </View>
    )
  }

  _renderItm = ({ item, index: i }) => {
    const { ernAct, showNews, type } = this.props
    const slideDim = 155
    const slideDim2 = ViewportWidth-100

    switch (true){
      case (!type):
        return <TouchableOpacity onPress={ ()=>ernAct(i) } style={{ }}>
          <View style={{ height: slideDim, width: slideDim, justifyContent: 'center' }}>
            <View style={{ position: 'absolute' }}>
              <Image style={{ height: slideDim, width: slideDim }} source={ earnIcos[i][1] } resizeMode='contain' />
            </View>
            <View style={{ alignItems: 'center', marginTop: 20 }}>
              <Image style={{ height: 50, width: 50, marginTop: -45 }} source={ earnIcos[i][0] } resizeMode='contain' />
              <View style={{ position: 'absolute', top: 0 }}>
                <AcuminProCondensedSemiBold style={{ color: '#fff', letterSpacing: 2, fontSize: 16, marginTop: 20, textAlign: 'center' }}>{ item }</AcuminProCondensedSemiBold>
              </View>
            </View>
            <View style={{ backgroundColor: '#000', width: 50, height: 50, position: 'absolute', top: 0, right: -10, justifyContent: 'center', borderRadius: 25 }}>
              <AcuminProCondensed style={{ color: '#21e7b6', fontSize: 20, textAlign: 'center', paddingTop: ios?5:0, letterSpacing: 2 }}>{ !i?'+2.50':'+5' }</AcuminProCondensed>
            </View>
          </View>
        </TouchableOpacity>
        break;
      case (type==1):
        //console.log(item._embedded?item._embedded['wp:featuredmedia'][0].source_url:null)
        return <TouchableOpacity onPress={ ()=>this.props.showNews({showSlideModal: true, modalContent: <News data={ item } closeModal={ this.props.closeModal } />})} >
          <View style={{ height: 200, width: slideDim2, justifyContent: 'flex-end' }}>
            <View style={{ position: 'absolute' }}>
              <Image style={{ height: 200, width: slideDim2, borderRadius: 25, backgroundColor: '#fff' }} source={ item._embedded?{uri: item._embedded['wp:featuredmedia'][0].source_url}:require('../../assets/images/login-logo.png') } resizeMode={item._embedded?'cover':'contain'} />
            </View>
            <View style={{ position: 'absolute', width: '100%', height: 100, borderBottomLeftRadius: 25, borderBottomRightRadius: 25, overflow: 'hidden' }}>
              <LinearGradient colors={[ 'rgba(24, 25, 26, 0)', 'rgba(24, 25, 26, .5)', '#18191a', '#18191a', '#18191a' ]} style={[ { height: 100 } ]} />
            </View>
            <View style={{ alignItems: 'flex-start', justifyContent: 'flex-end', marginLeft: 20, marginBottom: 20 }}>
              <AcuminProCondensedSemiBold style={{ color: '#fedb1b', letterSpacing: 2, fontSize: 16, marginTop: 20 }}>{ moment(item.data).format('MM/DD/YY') }</AcuminProCondensedSemiBold>
              <AcuminProCondensedSemiBold style={{ color: '#fff', letterSpacing: 2, fontSize: 16 }}>{ item.title.rendered }</AcuminProCondensedSemiBold>
            </View>
          </View>
          {/*<View style={{ height: 200, width: '100%', backgroundColor: 'rgba(0, 0, 0, .1)', position: 'absolute', borderRadius: 25 }} />*/}
        </TouchableOpacity>
        break;
    }
  }
}

class Tools extends React.Component {
  render() {
    const { country, sldModOpn, i, tool, navigate } = this.props
    return (<TouchableOpacity onPress={ ()=>(country=="USA")?(tool[0]=='feedback')?alert('Coming soon'):sldModOpn(tool[1]):alert("Margin calculator is available to US Dealers only for now - please check back later") } style={{ width: '25%', justifyContent: 'center', alignItems: 'center' }}>
      <View style={{ alignItems: 'center', marginTop: 10, backgroundColor: '#262a2c', padding: 10, borderRadius: 20, width: '90%', paddingTop: 20 }}>
          <Image style={{ height: 30, width: 30, backgroundColor: 'transparent' }} source={ toolIcos[i] } resizeMode='contain' />
          <AcuminProCondensedSemiBold numberOfLines={ 1 } style={{ color: '#fff', letterSpacing: 2, fontSize: 13, marginTop: 12.5 }}>{ tool[0].toUpperCase() }</AcuminProCondensedSemiBold>
      </View>
    </TouchableOpacity>)
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  content: {
    flex: .75,
  },
  homeBg: {
    flex: 1,
    position: 'absolute',
    height: '100%',
    width: '100%',
    zIndex: 0    
  },
  dealerName: { 
    color: '#fff', 
    fontSize: 20, 
    letterSpacing: 6
  },
  dealerShip: { 
    color: 'rgba(255, 255, 255, 0.66)', 
    fontSize: 20, 
    letterSpacing: 1.5,
    marginTop: -10
  },
  linGrad: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: 200,
    opacity: 1
  }
});

const toolIcos = [ 
  require('../../assets/images/tools-margins.png'), 
  require('../../assets/images/tools-feedback.png'),
  require('../../assets/images/tools-faq.png'),
  require('../../assets/images/tools-contact.png') 
]
const earnIcos = [ 
  [ require('../../assets/images/earn-sell.png'), require('../../assets/images/earn-sell-bg.jpg') ],
  [ require('../../assets/images/earn-lock.png'), require('../../assets/images/earn-lock-bg.jpg') ],
  [ require('../../assets/images/earn-submit.png'), require('../../assets/images/earn-submit-bg.jpg') ]
]