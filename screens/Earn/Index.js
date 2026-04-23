import React from 'react';
import { 
  Platform, 
  StyleSheet, 
  Image,
  ScrollView,
  Dimensions,
  View,
} from 'react-native';
import { Button, Left, Right } from 'native-base';
import { RebateHeader } from '../../components/Header';
import { ActivityIndicatorComp } from '../../components/ActivityIndicator';
import Carousel from 'react-native-snap-carousel';
import { FontAwesome, FontAwesomeSolid } from '../../components/FontAwesome';
import { RebateButton } from '../../components/Earn/Form';
import { ModalComponent } from '../../components/Modal';
import { Submission } from '../../components/ModalContent/Submission';
import { Troubleshoot } from '../../components/ModalContent/Troubleshoot';
import { Rebates } from '../../components/ModalContent/RebateOffers';
import { RebateFaq } from '../../components/ModalContent/RebateFaq';
import { TirePointsFaq } from '../../components/ModalContent/TirePointsFaq';
import { CameraPortalScreenEarn } from './CameraPortalScreenEarn';
import { xhr, _notifyH, is_dad } from '../../components/Helper';
import { GoldenTicketFaq } from '../../components/ModalContent/GoldenTicketFaq';
import { GoldenTicket } from '../../components/ModalContent/GoldenTicket';
import { 
  AcuminProCondensed, 
  AcuminProCondensedBold,
  AcuminProCondensedLight,
  AcuminProCondensedSemiBold,
  AcuminProCondensedBlack
} from '../../components/StyledText';

const { width: ViewportWidth, height: ViewportHeight } = Dimensions.get('window');
const ios = Platform.OS == 'ios' ;

export default class RebateScreen extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      showModal: false,
      ModalContent: <View />,
      ModalContentSlide: <View />,
      ModalContentCamera: null,
      ModalContentTroubleshoot: null,
      slideModal: false,
      carInd: 1
    };
  }

  componentDidMount = async () => {
    this.props.navigation.addListener('didFocus', ev => this.setState({ slideModal: false }))
  }

  render() {
    const {  ModalContent, showModal, slideModal, 
      ModalContentSlide, ModalContentCamera, ModalContentTroubleshoot, carInd } = this.state;
    const steps = [ 1, 2, 3 ]

    return (
      <View style={{ flex: 1, backgroundColor: '#18191a', paddingTop: ios?50:20 }}>{ this.state.isLoading && <ActivityIndicatorComp /> }
        <ScrollView>
          <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: 60 }}>
            <View style={{ alignItems: 'center',flexDirection: 'row', width: '80%', marginBottom: ios?0:10 }}>
              <AcuminProCondensedSemiBold style={{ color: '#21e7b6', fontSize: 80, marginTop: ios?20:-10, marginRight: 25 }}>{ steps.length }</AcuminProCondensedSemiBold>
              <AcuminProCondensedSemiBold style={{ color: '#fff', fontSize: 20, letterSpacing: 3.5, width: '75%' }}>WAYS TO EARN ______ DOLLARS IN THE PRO DEALER APP</AcuminProCondensedSemiBold>
            </View>   
            <View style={{ justifyContent: 'center', alignItems: 'center', top: -100 }}>
              <Carousel 
                ref={ (c) => this._carousel = c }
                data={ steps }
                renderItem={ (i) => this._renderStep(i) }
                sliderWidth={ ViewportWidth }
                itemWidth={ ViewportWidth - 50 }
                itemHeight={ ViewportHeight }
                windowSize={ 1 }
                inactiveSlideScale={1}
                inactiveSlideOpacity={1}
                useScrollView={ true }
                onSnapToItem={(index) => {
                  this.setState({ carInd: index+1 })
                }}
                layout={'default'}
                layoutCardOffset={100}
              />
            </View>
          </View>
          <View style={{ width: '100%', position: 'absolute', bottom: ios?60:100 }}>
            <AcuminProCondensedSemiBold style={{ textAlign: 'center', fontSize: 20, color: '#fff', letterSpacing: 2 }}>{ carInd } OF { steps.length }</AcuminProCondensedSemiBold>
          </View>
        </ScrollView>
        <ModalComponent hideClose={ true } showModal={ showModal }>
          <View style={{ flex:1, display: (ModalContentCamera||ModalContentTroubleshoot)?'none':'flex' }}>{ ModalContent }</View>
          { ModalContentCamera }
          { ModalContentTroubleshoot }
        </ModalComponent>
        <ModalComponent type={ 1 } hideClose={ true } showModal={ slideModal }> 
          { ModalContentSlide }
        </ModalComponent>
      </View> 
    )
  }

  _renderStep = i => {

    switch (true) {
      case(0 == i.index) :
        return (<View style={{ }}>
            <View style={ styles.stepsWrapper }>
              <Image source={require('../../assets/images/earn-1.jpg')} style={ styles.stepBg } /> 
              <StepTitle title={ 'SELL ______ TIRES & UPLOAD RECEIPTS' } index={ i.item } />
              <View style={{ alignItems: 'center' }}>
                <View style={{ width: '80%', alignSelf: 'center', marginTop: 5 }}>
                  <AcuminProCondensed style={ styles.slideContent }>
                    Earn 2.50 ______ Dollars for every ______ tire you sell, just submit proof of sale. ______ Dollars awarded on approval.
                  </AcuminProCondensed>
                </View>
                <RebateButton 
                  text={ <View style={{ flexDirection: 'row' }}>
                      <AcuminProCondensedBlack style={{ fontSize: 16, letterSpacing: 3.5, paddingTop: ios ? 5 : 0 }}>SUBMIT A TIRE SALE</AcuminProCondensedBlack>
                    </View> }
                  action={ () => { this.setState({ showModal: true, ModalContentCamera: <CameraPortalScreenEarn goBack={ ev => this.setState({ ModalContentCamera: null, showModal: false }) } _goToHome={ r => this.setState({ ModalContentCamera: null, showModal: false }) } />  }) }}
                  style={{ marginTop: 25, height: 55 }}
                />
              </View>
              <View style={{ alignSelf: 'center', width: '80%', borderTopWidth:1, borderTopColor: 'rgba(33, 231, 182, 0.3)', marginTop: 30 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 35 }}>
                  <AcuminProCondensedSemiBold style={{ width: '60%' ,fontSize: 16, letterSpacing: ios?2.25:1.25, color: 'rgba(255, 255, 255, 0.5)', marginTop: ios?0:-5 }}>OTHER ACTIONS:</AcuminProCondensedSemiBold>
                  <View style={{ width: '40%', flexDirection: 'row', marginTop: -15, justifyContent: 'flex-end' }}>
                    <Button onPress={ e => this.navigate('ACTIVITY') } style={{ borderRadius: 50, backgroundColor: '#fff', justifyContent: 'center', height: 45, width: 45, marginRight: 15 }}>
                      <FontAwesomeSolid style={{ color: '#000', alignSelf: 'center' }} name={'line-chart'} size={ 22.5 } />
                    </Button>
                    <Button onPress={ e => this.setState({ slideModal: true, ModalContentSlide: <TirePointsFaq leftAct={ ev => this.setState({ slideModal: false }) } goToActivity={ () => this.navigate('ActivityStack') } />  }) } style={{ borderRadius: 50, backgroundColor: '#fff', justifyContent: 'center', height: 45, width: 45 }}>
                      <FontAwesomeSolid style={{ color: '#000', alignSelf: 'center' }} name={'question'} size={ 22.5 } />
                    </Button>
                  </View>
                </View>
              </View>
            </View>
          </View>)
        break;
      case(1 == i.index) :
      return (<View style={{ }}>
        <View style={ styles.stepsWrapper }>
          <Image source={require('../../assets/images/earn-2.jpg')} style={ styles.stepBg } /> 
          <StepTitle title={ 'SUBMIT REBATES FOR CUSTOMERS' } index={ i.item } />
          <View style={{ alignItems: 'center' }}>
            <View style={{ width: '80%', alignSelf: 'center', marginTop: 5 }}>
              <AcuminProCondensed style={ styles.slideContent }>
                Earn 5 ______ Dollars for every rebate you submit for a customer. ______ Dollars awarded when customer accepts program terms.
              </AcuminProCondensed>
            </View>
            <View style={{ flexDirection: 'row', width: '100%', justifyContent: 'center', marginTop: 20 }}>
              <RebateButton 
                text={ <View style={{ flexDirection: 'row' }}>
                    <AcuminProCondensedBlack style={{ fontSize: 16, letterSpacing: 3.5, paddingTop: ios ? 5 : 0, color: '#21e7b6' }}>VIEW</AcuminProCondensedBlack>
                  </View> }
                action={ () => is_dad(this.setState.bind(this, { slideModal: true, ModalContentSlide: <Rebates leftAct={ ev => this.setState({ slideModal: false }) } navigate={ route => { this.navigate(route); this._hideModal() ; this.setState({ slideModal: false }) }} submission={ this._submission } />  })) }
                style={{ width: '37.5%', backgroundColor: 'transparent', borderWidth: 1, borderColor: '#21e7b6', marginRight: '5%', height: 55 }}
              />
              <RebateButton 
                text={ <View style={{ flexDirection: 'row' }}>
                    <AcuminProCondensedBlack style={{ fontSize: 16, letterSpacing: 3.5, paddingTop: ios ? 5 : 0 }}>SUBMIT</AcuminProCondensedBlack>
                  </View> }
                action={ () => is_dad(this._submissionMain) }
                style={{ width: '37.5%', height: 55 }}
              />
            </View>  
          </View>
          <View style={{ alignSelf: 'center', width: '80%', borderTopWidth:1, borderTopColor: 'rgba(33, 231, 182, 0.3)', marginTop: 30 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 35 }}>
              <AcuminProCondensedSemiBold style={{ width: '60%' ,fontSize: 16, letterSpacing: ios?2.25:1.25, color: 'rgba(255, 255, 255, 0.5)', marginTop: ios?0:-5 }}>OTHER ACTIONS:</AcuminProCondensedSemiBold>
              <View style={{ width: '40%', flexDirection: 'row', marginTop: -15, justifyContent: 'flex-end' }}>
                <Button onPress={ e => is_dad(this.navigate.bind(this, 'ACTIVITY')) } style={{ borderRadius: 50, backgroundColor: '#fff', justifyContent: 'center', height: 45, width: 45, marginRight: 10 }}>
                  <FontAwesomeSolid style={{ color: '#000', alignSelf: 'center' }} name={'line-chart'} size={ 22.5 } />
                </Button>
                <Button onPress={ e => is_dad(this.setState.bind(this, { slideModal: true, ModalContentSlide: <RebateFaq leftAct={ ev => this.setState({ slideModal: false }) } goToActivity={ () => this.navigate('ACTIVITY') } />  })) } style={{ borderRadius: 50, backgroundColor: '#fff', justifyContent: 'center', height: 45, width: 45 }}>
                  <FontAwesomeSolid style={{ color: '#000', alignSelf: 'center' }} name={'question'} size={ 22.5 } />
                </Button>
              </View>
            </View>
          </View>
        </View>
      </View>)
      break;
      case(2 == i.index) :
      return (<View style={{ }}>
        <View style={ styles.stepsWrapper }>
          <Image source={require('../../assets/images/earn-3.jpg')} style={ styles.stepBg } /> 
          <StepTitle title={ 'GOLDEN TICKET SUBMISSIONS' } index={ i.item } />
          <View style={{ alignItems: 'center' }}>
            <View style={{ width: '80%', alignSelf: 'center', marginTop: 5 }}>
              <AcuminProCondensed style={ styles.slideContent }>
                Earn 5 ______ Dollars once per month when you submit a Golden Ticket entry. Points awarded on submission.
              </AcuminProCondensed>
            </View>
            <View style={{ flexDirection: 'row', width: '100%', justifyContent: 'center', marginTop: 0 }}>
              <RebateButton 
                text={ <View style={{ flexDirection: 'row' }}>
                    <AcuminProCondensedBlack style={{ fontSize: 16, letterSpacing: 3.5, paddingTop: ios ? 5 : 0 }}>SUBMIT GOLDEN TICKET</AcuminProCondensedBlack>
                  </View> }
                action={ () => is_dad(this.goldenTicket) }
                style={{ marginTop: 25, height: 55 }}
              />
            </View>  
          </View>
          <View style={{ alignSelf: 'center', width: '80%', borderTopWidth:1, borderTopColor: 'rgba(33, 231, 182, 0.3)', marginTop: 30 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 35 }}>
              <AcuminProCondensedSemiBold style={{ width: '60%' ,fontSize: 16, letterSpacing: ios?2.25:1.25, color: 'rgba(255, 255, 255, 0.5)', marginTop: ios?0:-5 }}>OTHER ACTIONS:</AcuminProCondensedSemiBold>
              <View style={{ width: '40%', flexDirection: 'row', marginTop: -15, justifyContent: 'flex-end' }}>
                <Button onPress={ e => is_dad(this.setState.bind(this, { slideModal: true, ModalContentSlide: <GoldenTicketFaq leftAct={ ev => this.setState({ slideModal: false }) } goToActivity={ () => this.navigate('ActivityStack') } />  })) } style={{ borderRadius: 50, backgroundColor: '#fff', justifyContent: 'center', height: 45, width: 45 }}>
                  <FontAwesomeSolid style={{ color: '#000', alignSelf: 'center' }} name={'question'} size={ 22.5 } />
                </Button>
              </View>
            </View>
          </View>
        </View>
      </View>)
      break;
    }

  }

  navigate = (route, params) => {
    const { navigate } = this.props.navigation;
    navigate(route, params);
  }

  _hideModal = () => {
    this.setState({ showModal: false })
  }

  _troubleshoot = (formVal) => {
    this.setState({
      ModalContentTroubleshoot: <Troubleshoot formVal={ formVal } rightAct={ this._submission } />
    })
  }

  _submissionMain = () => {
    this.setState({
      ModalContent: <Submission ref={ r=>this.submission=r} donRebUp={ ()=>this.setState({ ModalContentCamera: null }) } leftAct={ this._hideModal } troubleshoot={ this._troubleshoot } upload={ this._upload } />, 
      showModal: true,
      ModalContentTroubleshoot: null
    })
  }

  _submission = () => {
    this.setState({
      ModalContentSlide: <Submission ref={ r=>this.submission=r} donRebUp={ ()=>this.setState({ ModalContentCamera: null }) } leftAct={ () => this.setState({ slideModal: false }) } troubleshoot={ this._troubleshoot } upload={ this._upload } />, 
      //showModal: true,
      ModalContentTroubleshoot: null
    })
  }

  _upload = () => {
    this.setState({
      ModalContentCamera: <CameraPortalScreenEarn type={ 1 } _success={ files => this.submission._submitRebate(files) } goBack={ ev => this.setState({ ModalContentCamera: null }) } _goToHome={ ev => this.setState({ ModalContentCamera: null }) } />, 
      showModal: true
    })
  }

  goldenTicket = () => {
    this.setState({
      ModalContentSlide: <GoldenTicket closeModal={ ()=>this.setState({slideModal: false}) } />, 
      slideModal: true
    })
  }

}

export class StepTitle extends React.Component {
  constructor(props) {
    super(props); 
    this.state = {
    };
  }


  render () {
    const { title, index } = this.props;
    const { } = this.state;

    return (
      <View style={{ }}>
        <View style={{ width: '80%', alignSelf: 'center' }}>
          <View style={{ }}>
            <AcuminProCondensed style={ styles.step }>{ index==1?'+2.50':'+5' }</AcuminProCondensed>
          </View>
          <AcuminProCondensedSemiBold style={{ fontSize: 60, letterSpacing: 10, color: '#fff', paddingTop: ios ? 5 : 0, textAlign: 'left', marginTop: 25 }}>0{index}</AcuminProCondensedSemiBold>
        </View>
        <View style={{ width: '80%', alignSelf: 'center', marginTop: -10 }}>
          <AcuminProCondensedSemiBold style={{ fontSize: 24, letterSpacing: 3, color: '#fff', marginTop: 15, textAlign: 'left' }}>{ title }</AcuminProCondensedSemiBold>
        </View>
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
  step: { 
    fontSize: 25, 
    letterSpacing: 2, 
    color: 'rgba(255, 255, 255, 1)', 
    paddingTop: ios?10:0,
    paddingLeft: 10,
    paddingRight: 10,
    marginTop: 15, 
    textAlign: 'center',
    alignSelf: 'flex-end',
    backgroundColor: '#0d0e0e',
    marginRight: -20,
    borderWidth: 1,
    borderColor: '#21e7b6'
  },
  stepsWrapper: { 
    marginLeft: 10, 
    marginRight: 10, 
    marginTop: 100, 
    shadowOffset: { width: 0, height: 0 }, 
    shadowRadius: 35, 
    shadowOpacity: 1.0, 
    shadowColor: '#000',
    paddingBottom: ios?0:40
  },
  stepBg: { 
    flex: 1, 
    position: 'absolute', 
    resizeMode: 'cover', 
    width: '100%', 
    height: ios?490:520
  },
  slideContent: { 
    fontSize: 18, 
    color: '#b5b5b5', 
    marginTop: 5, 
    textAlign: 'left' 
  }
});
