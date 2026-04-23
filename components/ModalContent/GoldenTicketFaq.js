import React from 'react';
import { 
  Animated, 
  TouchableOpacity, 
  Platform, 
  StyleSheet, 
  Image,
  ScrollView,
  FlatList,
  Dimensions,
  Easing,
  View,
  Linking,
} from 'react-native';
import { RebateHeader } from '../Header';
import { FontAwesome, FontAwesomeSolid } from '../../components/FontAwesome';
import { InputField, RebateButton } from '../../components/Earn/Form';
import { isIphoneX } from 'react-native-iphone-x-helper';
import RenderHTML, { defaultSystemFonts } from 'react-native-render-html';
import { ActivityIndicatorComp } from '../../components/ActivityIndicator';
import { 
  AcuminProCondensed, 
  AcuminProCondensedBold,
  AcuminProCondensedLight,
  AcuminProCondensedSemiBold,
  AcuminProCondensedBlack,
  AcuminProCondensedMedium 
} from '../../components/StyledText';

const ios = Platform.OS == 'ios' ;
const {height, width} = Dimensions.get('window');
export class GoldenTicketFaq extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
    };
  }

  componentDidMount = async () => { }

  render() {
    const { formVal, leftAct } = this.props;

    return (
      <View style={{ flex: 1, backgroundColor: '#141515' }}>{ this.state.isLoading && <ActivityIndicatorComp /> }
        <RebateHeader leftAct={ leftAct } rightHidden={ true } />
        <View>
          <View style={{ position: 'absolute', width: '100%' }}>
            <Image style={{ position: 'absolute' }} source={require('../../assets/images/rebate-faq-bg.png')} resizeMode={ 'cover' } />
            <View style={{ alignSelf: 'center', width: '80%', marginTop: 115 }}>
              <AcuminProCondensedSemiBold style={{ fontSize: 25, color: '#fff', textAlign: 'center', letterSpacing: 3 }}>GOLDEN TICKET FAQ</AcuminProCondensedSemiBold>
              <AcuminProCondensed style={{ fontSize: 18, color: 'rgba(255, 255, 255, 0.55)', textAlign: 'center' }}>We try to answer everything you’d need to know about earning ______ Dollars through the rebate program.</AcuminProCondensed>
            </View>
          </View>
          <ScrollView style={{ width: '90%', alignSelf: 'center', marginTop: 300 }}>
            <View style={{ marginBottom: 100 }}>
            { faq.map((item, i)=><FAQ index={i} key={i} values={item} goToActivity={ this.props.goToActivity } />)}
            </View>
          </ScrollView>
          {false && <View style={{ marginTop: 60, marginBottom: 40}}>
            <AcuminProCondensedSemiBold style={{ textAlign: 'center', color: '#fff', letterSpacing: 2, fontSize: 18, marginBottom: 20 }}>STILL HAVE QUESTIONS?</AcuminProCondensedSemiBold>
            <RebateButton 
              text={ <View style={{ flexDirection: 'row' }}>
                <AcuminProCondensedBlack style={{ fontSize: 18, letterSpacing: 2, paddingTop: ios ? 5 : 0 }}>CONTACT ______</AcuminProCondensedBlack>
              </View> }
              action={ () => Linking.openURL('https://www.______prodealer.com/contact/') }
              style={{ backgroundColor: '#fff', height: 60 }}
            />      
          </View>}
        </View>
      </View> 
    )
  }

  navigate = (route, params) => {
    const { navigate } = this.props.navigation;
    navigate(route, params);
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
      Animated.timing(this.state.animation, { toValue: height, duration: 250, useNativeDriver: false }).start();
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
      Animated.timing(this.state.animation, { toValue: 0, duration: 500, useNativeDriver: false }).start();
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
      outputRange: ['-180deg', '0deg']
    });

    return (
      <View style={{ paddingTop: (Platform.OS == 'android' ? 5 : 15), paddingBottom: 15, backgroundColor: ((index % 2 != 0) ? '#18191a' : '#252729') }}>

        <TouchableOpacity onPress={() => this.startAnimation(((height < 600) ? values.height + 20 : values.height ))}>
          <View style={{ flexDirection: 'row', marginTop: (isIphoneX ? 8 : 0) }}>
            <View style={{ justifyContent: 'center', marginLeft: 15, marginRight: 15}}>
              <AcuminProCondensedMedium style={{ fontSize: 30, color: 'rgba(255, 255, 255, 0.18)'  }}>Q</AcuminProCondensedMedium>
            </View> 
            <View style={{ justifyContent: 'center', flex: 1 }}>
              <AcuminProCondensedSemiBold style={{ fontSize: 18, marginRight: 5, letterSpacing: 0.5, color: '#fff' }}>{ values.question }</AcuminProCondensedSemiBold>                                   
            </View>
            <Animated.View style={{ transform: [{rotate: spin}], justifyContent: 'center', marginRight: 5 }}>
              <FontAwesome name="angle-up" color={'rgba(255, 255, 255, 0.46)'} size={25} style={{ padding: 8, lineHeight: 20 }}></FontAwesome>                  
            </Animated.View>
          </View>
        </TouchableOpacity>

        <Animated.View style={{ height: this.state.animation, flexDirection: 'row', overflow: 'hidden' }}>      
          <View style={{ justifyContent: 'flex-start', marginLeft: 15, marginRight: 15, marginTop: 13 }}>
            <AcuminProCondensedMedium style={{ fontSize: 30, letterSpacing: 1, color: '#21e7b6', height: 30 }}>A</AcuminProCondensedMedium>
          </View> 
          <View style={{ width: '80%', borderLeftWidth: 2, borderLeftColor: '#21e7b6', paddingLeft: 10, marginTop: 12, marginBottom: 10 }}>
          {index == 4 ? <TouchableOpacity onPress={ this.props.goToActivity }>
            <RenderHTML { ...DEFAULT_PROPS } source={{ html: values.answer }} imagesMaxWidth={Dimensions.get('window').width} />
          </TouchableOpacity> : <RenderHTML { ...DEFAULT_PROPS } source={{ html: values.answer }} imagesMaxWidth={Dimensions.get('window').width} /> }
          </View>
        </Animated.View>
      </View>
    );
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
  }
});

const faq = [
  { height:  (Platform.OS == 'ios' ? 90 : 110), question: 'How do I receive the Golden Ticket?', answer: '<span class="faq">The Golden ticket is provided in the ______ Yellow Box/Envelope mailing which happens roughly 3-4 times a year.</span>' },
  { height:  (Platform.OS == 'ios' ? 70 : 100), question: 'How many times can I enter the Golden Ticket?', answer: '<span class="faq">You many enter the Golden Ticket once per contest period.</span>' },
  { height:  (Platform.OS == 'ios' ? 70 : 80), question: 'What can you win?', answer: '<span class="faq">The prizes many vary from Free sets of motorcycle tires to ______ Dollars.</span>' },
  { height:  (Platform.OS == 'ios' ? 70 : 100), question: 'How do I know I won?', answer: '<span class="faq">Winners will be contacted by ______ shortly after the submission window ends.</span>' },
];

const DEFAULT_PROPS = {
  tagsStyles: { 
    'h3': { fontFamily: 'acumin-pro-condensed-bold', letterSpacing: 1, marginBottom: 15, fontSize: 22 },
    'p': { fontFamily: 'acumin-pro-condensed', letterSpacing: 1, marginBottom: 15, fontSize: 18 },
    'span': { fontFamily: 'acumin-pro-condensed', letterSpacing: 1, fontSize: 18, color: '#cac9c9' },
    'strong': { fontFamily: 'acumin-pro-condensed-bold', letterSpacing: 1, marginBottom: 15, fontSize: 18 },    
  },
  classesStyles: {
    'faq': { fontFamily: 'acumin-pro-condensed', letterSpacing: 0.5, fontSize: 16, marginRight: 5 },
    'ul2': { marginTop: 20 }
  },
  contentWidth: Dimensions.get('window').width,
  systemFonts: [ ...defaultSystemFonts, 'acumin-pro-condensed', 'acumin-pro-condensed-bold' ],
  //onLinkPress: (evt, href) => Linking.openURL(href)
};