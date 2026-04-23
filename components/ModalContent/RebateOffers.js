import React from 'react';
import { 
  Platform, 
  StyleSheet, 
  Image,
  ScrollView,
  ActivityIndicator,
  Dimensions,
  View,
  ImageBackground,
  TouchableOpacity
} from 'react-native';
import { Button, Left, Right } from 'native-base';
import moment from 'moment';
import Constants from 'expo-constants'
import { RebateButton } from '../../components/Earn/Form';
import { RebateHeader } from '../Header';
import Carousel from 'react-native-snap-carousel';
import { xhr } from '../../components/Helper';
import { isIphoneX } from 'react-native-iphone-x-helper';
import { FontAwesome, FontAwesomeSolid } from '../../components/FontAwesome';
import PDFReader from 'rn-pdf-reader-js'
import { EligibleTires } from '../../components/ModalContent/EligibleTires';
import Modal from 'react-native-modal';
import * as SecureStore from 'expo-secure-store'
import { 
  AcuminProCondensed, 
  AcuminProCondensedBold,
  AcuminProCondensedLight,
  AcuminProCondensedSemiBold,
  AcuminProCondensedBlack
} from '../../components/StyledText';

const { width: ViewportWidth, height: ViewportHeight } = Dimensions.get('window');
const ios = Platform.OS == 'ios' ;
export class Rebates extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      rebateOffers: [],
      isLoading: true,
      modalContent: <View />,
      showModal: false,
      hideClose: true
    };
  }

  componentDidMount = async () => {
    let formData = new FormData()
    let country = await SecureStore.getItemAsync("country")?await SecureStore.getItemAsync("country"):'USA'

    formData.append("action", "active_rebate_offers")
    xhr(Constants.expoConfig.extra.endpoints.dmtAjax, (rebateOffers) => {
      //console.log('rebateOffers', rebateOffers)
      this.setState({
        rebateOffers: rebateOffers.filter(r => r.country.toUpperCase() == country.toUpperCase()),
        isLoading: false
      }, function(){})
      this._busy = false
    }, {}, formData, 'POST', { name: 'x-from', value: 'dppapp' }, true)

  }

  _processForm = (params, step) => { }

  render() {
    const { hideClose, modalContent, rebateOffers, showModal } = this.state;

    return (
      <View style={{ flex: 1, backgroundColor: '#1f2729' }}>{ this.state.isLoading && <ActivityIndicator size="large" color={'#fff'} style={{ position: 'absolute', left: ViewportWidth/2-20, zIndex: 5, top: ViewportHeight/2-20 }} /> }
        <ImageBackground source={require('../../assets/images/______-rebate-dash.jpg')} style={{ flex: 1 }}> 
          <RebateHeader text={ 'REBATES' } leftAct={ () => this.props.leftAct() } rightHidden={ true } />
          <ScrollView contentContainerStyle={{ flex: 1 }}>
            <View style={{ flex:0.15, justifyContent: 'center' }}>
              <Image source={ require('../../assets/images/logo.png') } style={{ width: 80, heigth: 80, alignSelf: 'center' }} resizeMode={ 'contain' } />
            </View>
            <View style={{ flex:0.6 }}>
              <Carousel 
                ref={ (c) => this._carousel = c }
                data={ rebateOffers }
                renderItem={ ({ item: rebate, index }) => <View style={{ flex: 1 }}>
                  <View style={{ marginLeft: 10, flex: 1, marginRight: 10, backgroundColor: 'rgba(0, 0, 0, 0.4)' }}>
                    <View style={{ flex: 0.90, padding: 30, paddingTop: 40, justifyContent: 'center' }}>
                      <AcuminProCondensedSemiBold style={{ fontSize: 15, letterSpacing: 2, color: '#21e7b6', paddingTop: ios ? 5 : 0 }}>AVAILABLE CUSTOMER REBATES ({ index+1 } OF { rebateOffers.length }):</AcuminProCondensedSemiBold>
                      <AcuminProCondensedSemiBold style={{ fontSize: 22, letterSpacing: 2, color: '#fff', marginTop: 15 }}>{ rebate.rebate_name }</AcuminProCondensedSemiBold>
                      <ScrollView>
                        <AcuminProCondensed style={{ fontSize: 16, color: '#c3c3c3', marginTop: 15 }}>{ rebate.description }</AcuminProCondensed>
                      </ScrollView>
                    </View>
                    <View style={{ flex: 0.10, flexDirection: 'row', borderTopWidth: 1, borderTopColor: '#194a40', width: '90%', alignItems: 'center', padding: 20, justifyContent: 'space-between', alignSelf: 'center' }}>
                      <AcuminProCondensedBold style={{ fontSize: 18, color: '#fff', paddingTop: ios ? 5 : 0 }}>{ moment(rebate.start).format('MM/DD/YY') } - { moment(rebate.end).format('MM/DD/YY') }</AcuminProCondensedBold>
                      <View style={{ flexDirection: 'row' }}>
                        {rebate.pdf&&<Button onPress={ ev => this.setState({ 
                          modalContent: <View style={{ flex: 1}}><TouchableOpacity
                          style={[ styles.closeButton, {zIndex: 999, position: 'absolute' } ]}
                          onPress={ ev => this.setState({ showModal: false }) }
                        >
                          <FontAwesome name={'times'} style={[ styles.closeButton__text, {color: '#000'} ]} />
                        </TouchableOpacity><PDFReader source={{ uri: rebate.pdf }} /></View>, 
                          showModal: true, hideClose: false }) } style={[ styles.rebateIcon, { marginRight: 5 } ]}
                        >
                          <Image source={ require('../../assets/images/rebate-offer-icon.png') } style={{ resizeMode: 'contain', height: 20, width: 20 }} />
                        </Button>}
                        <Button onPress={ ev => this.setState({ modalContent: <EligibleTires eligibleTires={ rebate.models } leftAct={ ev => this.setState({ showModal: false }) } />, showModal: true, hideClose: true }) } style={[ styles.rebateIcon, { marginRight: 5 } ]}>
                          <Image source={ require('../../assets/images/eligible-tire-icon.png') } style={{ resizeMode: 'contain', height: 20, width: 20 }} />
                        </Button>
                      </View>
                    </View>
                  </View>
                </View> }
                sliderWidth={ ViewportWidth }
                itemWidth={ ViewportWidth - 50 }
                windowSize={ 1 }
                inactiveSlideScale={1}
                inactiveSlideOpacity={1}
                useScrollView={ true }
                onSnapToItem={(index) => {
                  // Get more clients
                }}
                layout={'default'}
                layoutCardOffset={100}
              />
            </View>
            <View style={{ flex: 0.25, justifyContent: 'center' }}>
              <RebateButton 
                text={ <AcuminProCondensedBlack style={{ fontSize: 16, letterSpacing: 2, padding: 7.5 }}>SUBMIT REBATE   <FontAwesome style={{ color: '#000', padding: 0, margin: 0 }} name={'arrow-right'} size={16} /> </AcuminProCondensedBlack> }
                action={ () => this.props.submission() }
                style={{ }}
              />            
              <Button transparent style={{ justifyContent: 'center', marginTop: 15, flexDirection: 'row' }} onPress={ () => this.props.navigate('ACTIVITY') }>
                <AcuminProCondensedBlack style={{ fontSize: 16, letterSpacing: 2, color: '#21e7b6', padding: 7.5 }}>VIEW REBATE HISTORY  <FontAwesome style={{ color: '#21e7b6' }} name={'arrow-right'} size={16} /></AcuminProCondensedBlack>
              </Button>
            </View>
          </ScrollView>
        </ImageBackground>
        <Modal coverScreen={ false } style={{ margin: 0, padding: 0 }} isVisible={ showModal } closeModal={ e => this.setState({ showModal: false }) } animationIn={ 'slideInRight' } animationOut={ 'slideOutRight' }>
          { modalContent } 
        </Modal>
      </View> 
    )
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
  rebateIcon: {
    borderRadius: 20, 
    backgroundColor: '#fff', 
    padding: 10, 
    width: 40, 
    height: 40, 
    marginRight: 5
  },
  closeButton: {
    alignSelf: 'flex-start',
    height: 50,
    width: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 0,
    marginLeft: 0,
    padding: 2,
    zIndex: 2
  },
  closeButton__text: {
    backgroundColor: 'transparent',
    fontSize: 30,
    lineHeight: 30,
    color: '#fff',
  }
});
