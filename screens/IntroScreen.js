import React from 'react'
import {
  Text,
  View,
  Dimensions,  
  TouchableOpacity, 
  Platform
} from 'react-native';
import { 
  AcuminProCondensed, 
  AcuminProCondensedBold,
  AcuminProCondensedLight,
  AcuminProCondensedSemiBold,
  AcuminProCondensedBlack,
} from '../components/StyledText';

import { Asset } from 'expo-asset';
import * as SecureStore from 'expo-secure-store'
import { StatusBar } from 'expo-status-bar'
import Swiper from 'react-native-swiper';
import { isIphoneX } from 'react-native-iphone-x-helper';
import * as SplashScreen from 'expo-splash-screen';
import { FontAwesome } from '../components/FontAwesome';
import { WebView } from 'react-native-webview';
import { slide1, slide2, slide3 } from '../assets/svg/Slides'
import { SafeAreaSpacer } from '../components/Helper';

const HIT_SLOP = {top: 15, left: 15, right: 15, bottom: 15};
const {height, width} = Dimensions.get('window');
const defaultHtml = Asset.fromModule(require('./../assets/svg/default.html'));
const ios = Platform.OS == 'ios' ;
export default class IntroScreen extends React.Component {

  constructor (props) {
    super(props);
    this.state = {
      prevSlide: 0,
      slide1: { html: defaultHtmlInline },
      slide2: { html: defaultHtmlInline },
      slide3: { html: defaultHtmlInline },
      populatedSlides: [],
      slidesLoading: [ true, true, true ]
    }
  }

  UNSAFE_componentWillMount = async() => { };

  componentDidMount = async() => {

    // Check if intro has already shown
    //await SecureStore.setItemAsync('introDone', 'false');    // Debug app intro
    let introDone = await SecureStore.getItemAsync('introDone'); 
    if (introDone == 'true') {
      this.props.navigation.navigate('LoginStack');
    } else {
      await SplashScreen.hideAsync();
    }

    this._renderAnimation(0);
  };

  render() {
    const { slide1, slide2, slide3, slidesLoading } = this.state;

    return (
      <View style={[styles.wrapper]}>
        <StatusBar style={'dark' } /> 
        <SafeAreaSpacer style={{ backgroundColor: 'transparent' }} />
        <View style={{ zIndex: 1, height: ios?25:0 }}>
          <TouchableOpacity
            hitSlop={HIT_SLOP}
            style={styles.closeButton}
            onPress={this._goToDash}
          >
            <Text style={styles.closeButton__text}>×</Text>
          </TouchableOpacity>
        </View>
        <Swiper
          showsButtons={false}
          activeDotStyle={ styles.activeDotStyle } 
          paginationStyle={ styles.paginationStyle } 
          dotStyle={ styles.dotStyle }
          ref={(swiper) => {this.swiper = swiper;}}
          onTouchStartCapture={(e, state) => {
            //console.log((state.index+1))
            //this._renderAnimation(state.index+1);
          }}
          loop={false}
          style={{ marginTop: 0 }}
          onIndexChanged={ this._renderAnimation }
        >
          <View style={[ styles.slide ]}>
            <View style={ styles.webViewWrapper}> 
              { !!slidesLoading[0]&&<View style={{ position: 'absolute', bottom: 0, height: '100%', width: '100%', backgroundColor: '#f3f2f2', zIndex: 2 }} /> }
              <WebView useWebKit={true} scrollEnabled={false} bounce={false} onLoadEnd={ this._showSlide } style={ styles.webViewSlide } source={ slide1 } />
            </View>
            <AcuminProCondensedSemiBold style={[ styles.text, styles.title1 ]}>OH HEY, WELCOME TO THE</AcuminProCondensedSemiBold>
            <AcuminProCondensedSemiBold style={[ styles.text, styles.title2 ]}>______ REWARDS APP!</AcuminProCondensedSemiBold>
            <AcuminProCondensed style={[ styles.text ]}>
              {/*We made it easy for Pro Dealers like you to rack up reward points for every tire sold at your dealership.*/}
              We made it easy for pro dealers like you to rack up ______ Dollars for every tire sold at your dealership.
            </AcuminProCondensed>
            <TouchableOpacity onPress={() => this._nextSlide()} style={styles.cta} >
              <AcuminProCondensedSemiBold style={styles.ctaText}>QUICKLY TOUR FEATURES <FontAwesome name={'arrow-right'} size={16} color={'#fff'} style={{ marginLeft: 10 }} /></AcuminProCondensedSemiBold>
              
            </TouchableOpacity>
            <TouchableOpacity onPress={() => this._goToDash()} style={styles.cta2} >
              <AcuminProCondensedSemiBold style={styles.ctaText2}>SKIP TOUR & LOGIN</AcuminProCondensedSemiBold>
            </TouchableOpacity>
          </View>
          <View style={styles.slide}>
            <View style={ styles.webViewWrapper}>
              { !!slidesLoading[1]&&<View style={{ position: 'absolute', bottom: 0, height: '100%', width: '100%', backgroundColor: '#f3f2f2', zIndex: 2 }} /> }
              <WebView useWebKit={true} scrollEnabled={false} bounce={false} onLoadEnd={ this._showSlide } style={ styles.webViewSlide } source={ slide2 } />
              <View style={{ height: 10, width: 10, backgroundColor: '#eee' }} />
            </View> 
            <AcuminProCondensedSemiBold style={[ styles.text, styles.title1 ]}>POINT. SHOOT. UPLOAD...</AcuminProCondensedSemiBold>
            <AcuminProCondensedSemiBold style={[ styles.text, styles.title2 ]}>______ DOLLARS!</AcuminProCondensedSemiBold>
            <AcuminProCondensed style={[ styles.text ]}>
              {/*For every tire you sell, you’ll earn points which you can use for credits to your account or ______ swag for your dealership. Simply take photos of your customer receipts, upload them, and we’ll handle the rest. */}
              For every tire you sell, you’ll earn ______ Dollars which you can use for credits to your account or ______ swag for your dealership. Simply take photos of your customer receipts right from our app, upload them, and we’ll handle the rest.
            </AcuminProCondensed>
            <TouchableOpacity onPress={() => this._nextSlide()} style={styles.cta} >
              <Text style={styles.ctaText}>
                <AcuminProCondensedBlack style={styles.ctaText}>NEXT:</AcuminProCondensedBlack> 
                <AcuminProCondensedSemiBold style={styles.ctaText}>NOTIFICATIONS</AcuminProCondensedSemiBold> <FontAwesome name={'arrow-right'} size={16} color={'#fff'} />
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => this._goToDash()} style={styles.cta2} > 
              <AcuminProCondensedSemiBold style={styles.ctaText2}>SKIP TOUR & LOGIN</AcuminProCondensedSemiBold>
            </TouchableOpacity>
          </View>
          <View style={styles.slide}>
            <View style={ styles.webViewWrapper}>
              { !!slidesLoading[2]&&<View style={{ position: 'absolute', bottom: 0, height: '100%', width: '100%', backgroundColor: '#f3f2f2', zIndex: 2 }} /> }
              <WebView useWebKit={true} scrollEnabled={false} bounce={false} onLoadEnd={ this._showSlide } style={ styles.webViewSlide } source={ slide3 } />
            </View>
            <AcuminProCondensedSemiBold style={[ styles.text, styles.title1 ]}>KEEP TRACK OF ______</AcuminProCondensedSemiBold>
            <AcuminProCondensedSemiBold style={[ styles.text, styles.title2 ]}>DOLLAR ACTIVITY</AcuminProCondensedSemiBold>
            <AcuminProCondensed style={[ styles.text ]}>
              Once we’ve reviewed your invoices, if all looks good, we will award your ______ Dollars and you will be notified immediately upon approval. If there’s an issue you need to resolve we’ll let you know how to fix as well to make sure you earn ______ Dollars!
              {/*For every tire you sell, you’ll earn points which you can use for credits to your account or other ______ swag for your dealership. Simply take photos of your customer invoices, upload them, and we’ll handle the rest. */}
            </AcuminProCondensed>
            <TouchableOpacity onPress={() => this._goToDash()} style={styles.cta} >
              <AcuminProCondensedSemiBold style={styles.ctaText}>GET STARTED</AcuminProCondensedSemiBold>
            </TouchableOpacity>
          </View>
          {/*<View style={styles.slide}>
            <Image source={ require('../assets/images/slide-icon.png') } resizeMode='contain' style={ styles.slideImage } />
            <AcuminProCondensedSemiBold style={[ styles.text, styles.title1 ]}>MONITOR YOUR REWARDS</AcuminProCondensedSemiBold>
            <AcuminProCondensedSemiBold style={[ styles.text, styles.title2 ]}>POINTS ACTIVITY</AcuminProCondensedSemiBold>
            <AcuminProCondensed style={[ styles.text ]}>              \
              For every tire you sell, you’ll earn points which you can use for credits to your account or other ______ swag for your dealership. Simply take photos of your customer invoices, upload them, and we’ll handle the rest.
            </AcuminProCondensed>
            <TouchableOpacity onPress={() => this._goToDash()} style={styles.cta} >
              <AcuminProCondensedSemiBold style={styles.ctaText}>GET STARTED</AcuminProCondensedSemiBold>
            </TouchableOpacity>
          </View>*/}
        </Swiper>
      </View>
    );
  }

  _renderAnimation = async (index) => {
    const { populatedSlides } = this.state;

    if (populatedSlides.includes(index)) { return; }
    switch (index) {
      case (0):
        this.setState({
          slide1: { html: slide1 }
        });
        break;
      case (1):
        this.setState({
          slide2: { html: slide2 }
        });
        break;
      case (2):
        this.setState({
          slide3: { html: slide3 }          
        });
        break;
    }
   populatedSlides.push(index);

  }

  _nextSlide = () => {
    this.swiper.scrollBy(1);
  }

  _prevSlide = (e, state, context) => {
    this.setState({
      prevSlide: state.index
    });
  }

  _goToDash = (e, state, context) => {
    this.props.navigation.navigate('LoginStack');
  }

  _showSlide = slidesLoading => {
    if (this.swiper) {
      const { index } = this.swiper.state
      switch (true) {
        case (index == 0):
          setTimeout(()=>this.setState({ slidesLoading: [0,1,1] }), 100)
          break;
        case (index == 1):
          this.setState({ slidesLoading: [0,0,1] })
          break;
        default:
          this.setState({ slidesLoading: [0,0,0] })
      }
    }
  }

}

var styles = {
  wrapper: {
    backgroundColor: '#f3f2f2',
    flex: 1,
  },
  slide: {
    flex: 1,
    alignItems: 'center',
    top: (isIphoneX() ? '12%' : '5%')
  },
  slideImage: { 
    height: '32%', 
    width: '70%'
  },
  text: {
    fontSize: 15,
    color: '#000',
    width: '60%',
    marginTop: ((height < 600) ? '3%' : '5%'),
  },
  title1: {
    fontSize: ((height < 600) ? 20 : 22.5),
    marginTop: 0,
    textAlign: 'center',
    letterSpacing: 1,
    width: '70%'
  },
  title2: {
    fontSize: 27.5,
    textAlign: 'center',
    marginTop: '0%',
    letterSpacing: 1,
    width: '70%'
  },
  cta: {
    width: '70%',
    backgroundColor: '#000',
    marginTop: '5%',
    borderRadius: 25
  },
  ctaText: {
    color: '#fff',
    textAlign: 'center',
    lineHeight: (Platform.OS == 'android' ? 50 : 45),
    justifyContent: 'center',
    height: (Platform.OS == 'android' ? 50 : 45),
    letterSpacing: 2,
    fontSize: 13
  },
  cta2: {
    width: '60%',
    marginTop: 20,
  },
  ctaText2: {
    color: '#000',
    textAlign: 'center',
    letterSpacing: 1.5
  },
  activeDotStyle: {
    height: 10, 
    width: 10, 
    borderRadius: 50, 
    borderWidth: 1, 
    borderColor: '#ffe000', 
    backgroundColor: '#ffe000'
  },
  dotStyle: { 
    borderWidth: 1, 
    borderColor: '#fff', 
    backgroundColor: '#000', 
    height: 10, 
    width: 10, 
    borderRadius: 50 
  },
  activeDotStyle: {
    height: 10, 
    width: 10, 
    borderRadius: 50, 
    borderWidth: 1, 
    borderColor: '#ffe000', 
    backgroundColor: '#ffe000'
  },
  paginationStyle: { 
    backgroundColor: '#000', 
    height: 50, 
    bottom: 0 
  },
  closeButton: {
    alignSelf: 'flex-end',
    height: 50,
    width: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 5,
    marginRight: 25,
    padding: 2,
    position: 'absolute',
    zIndex: 1
  },
  closeButton__text: {
    backgroundColor: 'transparent',
    fontSize: 35,
    lineHeight: 35,
    color: '#000',
    textAlign: 'center',
  },
  webViewWrapper: {
    width: ((height < 600) ? 300 : 300),
    height: ((height < 600) ? 200 : 275), 
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: 'rgba(243, 242, 242, 1)'
  },
  webViewSlide: { 
    height: 400, 
    width: ((height < 600) ? 300 : 400), 
    marginLeft: (Platform.OS == 'ios' ? ((height < 600) ? -17.5 : -80) : -70) },
    backgroundColor: 'rgba(243, 242, 242, 1)'
}

const defaultHtmlInline = `
  <!Doctype html>
  <html>
    <head>
      <meta charset="utf-8">
      <title>HomePage</title>
      <style>     
        body {
          background-color: transparent;
          margin: 0;
          padding: 0 0 0 0;
        }
      </style>
    </head>
    <body></body>
  </html>
`;
