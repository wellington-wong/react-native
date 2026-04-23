import React from 'react';
import { 
  Platform, 
  StyleSheet, 
  Image,
  ScrollView,
  Dimensions,
  View,
} from 'react-native';
import { RebateHeader } from '../../components/Header'
import { ActivityIndicatorComp } from '../../components/ActivityIndicator'
import moment from 'moment'
import RenderHTML, { defaultSystemFonts } from 'react-native-render-html';
import { LinearGradient } from 'expo-linear-gradient'
import { 
  AcuminProCondensed, 
  AcuminProCondensedSemiBold,
} from '../../components/StyledText';

const { width: ViewportWidth, height: ViewportHeight } = Dimensions.get('window');
const ios = Platform.OS == 'ios' ;
export class News extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
    };
  }

  componentDidMount = async () => {
    this.setState({
    });
  }

  render() {
    const { data: news } = this.props
    console.log(news)
    return (
      <View style={{ flex: 1, backgroundColor: '#18191a' }}>{ this.state.isLoading && <ActivityIndicatorComp /> }
        <RebateHeader text={ 'NEWS' } leftAct={ this.props.closeModal } leftIco={ 'ios-close' } leftIcoSze={ 32.5 } rightHidden={ true } />
        <ScrollView>
          <View style={{ zIndex: 999 }}>
            <Image style={{ width: ViewportWidth, height: ViewportWidth/1.633, backgroundColor: '#fff' }} source={ news._embedded?{uri: news._embedded['wp:featuredmedia'][0].source_url}:require('../../assets/images/login-logo.png') } resizeMode={news._embedded?'cover':'contain'} />
            <View style={{ position: 'absolute', width: '100%', height: 100, bottom: 0, overflow: 'hidden' }}>
              <LinearGradient colors={[ 'rgba(24, 25, 26, 0)', 'rgba(24, 25, 26, .5)', '#18191a', '#18191a', '#18191a' ]} style={[ { height: 100 } ]} />
            </View>
            <View style={{ width: '90%', alignSelf: 'center' }}>
              <View style={{ width: '80%', alignSelf: 'center', marginTop: -25 }}>
                <AcuminProCondensedSemiBold style={{ color: '#fedb1b', fontSize: 16, letterSpacing: 3 }}>{ moment(news.data).format('MM/DD/YY') }</AcuminProCondensedSemiBold>
                <AcuminProCondensedSemiBold style={{ color: '#fff', fontSize: 20, letterSpacing: 2, marginTop: 10 }}>{ news.title.rendered }</AcuminProCondensedSemiBold>
              </View>
            </View>
          </View>
          <View style={{ width: '90%', marginTop: -1, alignSelf: 'center', backgroundColor: '#18191a', elevation: 100, shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowRadius: 20, shadowOpacity: 1.0, paddingBottom: 20 }}>
            <View style={{ width: '80%', alignSelf: 'center', padding: 7.5, paddingLeft: 20, paddingRight: 20, borderLeftWidth: 2, borderLeftColor: '#ffea00', marginTop: 20 }}>
              <RenderHTML {...DEFAULT_PROPS} source={{ html: news.content.rendered }} />
            </View>
          </View>
          <View style={{ width: '80%', alignSelf: 'center', marginTop: 40, marginBottom: 40 }}>
            <AcuminProCondensed style={{ color: '#fedb1b', letterSpacing: 2.5, fontSize: 18 }}>{ news.title.rendered }</AcuminProCondensed>
            <View style={{ marginTop: 15 }}>
              <RenderHTML {...DEFAULT_PROPS2} source={{ html: news.content.rendered }} />
            </View>
          </View>
        </ScrollView>
      </View> 
    )
  }
}

const DEFAULT_PROPS = {
  tagsStyles: { 
    'h3': { fontFamily: 'acumin-pro-condensed-bold', letterSpacing: 1, marginBottom: 15, fontSize: 22 },
    'p': { fontFamily: 'acumin-pro-condensed', color: '#b9b9b9', letterSpacing: 1, marginBottom: 15, fontSize: 17 },
    'a': { fontFamily: 'acumin-pro-condensed', letterSpacing: 1, marginBottom: 15, fontSize: 18 },
    'span': { fontFamily: 'acumin-pro-condensed', letterSpacing: 1, fontSize: 18 },
    'strong': { fontFamily: 'acumin-pro-condensed-bold', letterSpacing: 1, marginBottom: 15, fontSize: 18 }
  },
  classesStyles: {
    'faq': { fontFamily: 'acumin-pro-condensed', letterSpacing: 0.5, fontSize: 16, marginRight: 5 },
    'ul2': { marginTop: 20 }
  },
  contentWidth: Dimensions.get('window').width,
  systemFonts: [ ...defaultSystemFonts, 'acumin-pro-condensed', 'acumin-pro-condensed-bold' ],
  //onLinkPress: (evt, href) => Linking.openURL(href),
};

const DEFAULT_PROPS2 = {
  tagsStyles: { 
    'h3': { fontFamily: 'acumin-pro-condensed-bold', letterSpacing: 1, marginBottom: 15, fontSize: 22 },
    'p': { fontFamily: 'acumin-pro-condensed', color: '#fff', letterSpacing: 0.5, marginBottom: 15, fontSize: 16 },
    'a': { fontFamily: 'acumin-pro-condensed', letterSpacing: 1, marginBottom: 15, fontSize: 18 },
    'span': { fontFamily: 'acumin-pro-condensed', letterSpacing: 1, fontSize: 18 },
    'strong': { fontFamily: 'acumin-pro-condensed-bold', letterSpacing: 1, marginBottom: 15, fontSize: 18 }
  },
  classesStyles: {
    'faq': { fontFamily: 'acumin-pro-condensed', letterSpacing: 0.5, fontSize: 16, marginRight: 5 },
    'ul2': { marginTop: 20 }
  },
  contentWidth: Dimensions.get('window').width,
  systemFonts: [ ...defaultSystemFonts, 'acumin-pro-condensed', 'acumin-pro-condensed-bold' ],
  //onLinkPress: (evt, href) => Linking.openURL(href),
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
});
