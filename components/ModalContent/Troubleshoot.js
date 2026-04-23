import React from 'react';
import { 
  Animated, 
  TouchableOpacity, 
  Platform, 
  StyleSheet, 
  Image,
  StatusBar,
  ScrollView,
  FlatList,
  ActivityIndicator,
  Dimensions,
  Easing,
  Text,
  View,
  ImageBackground  
} from 'react-native'
import Constants from 'expo-constants'
import { parse } from 'node-html-parser'
import { RebateHeader } from '../Header'
import Carousel from 'react-native-snap-carousel'
import { FontAwesome, FontAwesomeSolid } from '../../components/FontAwesome'
import { InputField, RebateButton } from '../../components/Earn/Form'
import validator from 'email-validator'
import { ActivityIndicatorComp } from '../../components/ActivityIndicator';
import { xhr, _serialize } from '../../components/Helper';
import { 
  AcuminProCondensed, 
  AcuminProCondensedBold,
  AcuminProCondensedLight,
  AcuminProCondensedSemiBold,
  AcuminProCondensedBlack
} from '../../components/StyledText';

const { width: ViewportWidth, height: ViewportHeight } = Dimensions.get('window');
const ios = Platform.OS == 'ios' ;

export class Troubleshoot extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      isLoading: false,
      emailMessage: {
        change: '',
        resend: '',
        notify:''
      }
    };
  }

  componentDidMount = async () => { }

  render() {
    const { isLoading } = this.state;
    const { formVal } = this.props;

    return (<View style={{ flex: 1, backgroundColor: '#18191a' }}>{ isLoading && <ActivityIndicatorComp /> }
      <RebateHeader text={ 'TROUBLESHOOTING' } leftAct={ () => !this._carousel.currentIndex?this.props.rightAct():(this._carousel.currentIndex==2?this._carousel.snapToItem(0):this._carousel.snapToPrev()) }  rightAct={ () => this.props.rightAct() } />
      <ScrollView style={{ }}>
        <Carousel 
          ref={ (c) => this._carousel = c }
          data={[ 1, 2, 2, 3 ]}
          renderItem={ (i) => this._renderStep(i) }
          sliderWidth={ ViewportWidth }
          itemWidth={ ViewportWidth - 20 }
          windowSize={ 1 }
          inactiveSlideScale={1}
          inactiveSlideOpacity={1}
          useScrollView={ true }
          onSnapToItem={(index) => {
            // Get more clients
          }}
          layout={'default'}
          scrollEnabled={ false }
        />
      </ScrollView>
    </View>)
  }

  _renderStep = i => {
    const { formVal } = this.props;
    const { emailMessage } = this.state;

    switch (true) {
      case(0 == i.index) :
        return (<View style={{ }}>
            <View style={ styles.stepsWrapper }>
              <StepTitle title={ 'IS THE EMAIL CORRECT?' } index={ i.item } />
              <View style={{ alignItems: 'center' }}>
                <View style={{ borderWidth: 0.5, borderColor: '#21e7b6', borderRadius: 10, paddingTop: ios?5:0, width: '90%', alignItems:'center', marginTop: 20 }}>
                  <AcuminProCondensedLight numberOfLines={1} style={{ color: '#6fedce', letterSpacing: 2, fontSize: 21, padding: 15 }}>{ formVal.email.toUpperCase() }</AcuminProCondensedLight>
                </View>     
                <RebateButton 
                  text={ <View style={{ flexDirection: 'row', paddingTop: 5, paddingBottom: 5 }}>
                      <AcuminProCondensedBlack style={{ fontSize: 16, letterSpacing: 3, paddingTop: ios ? 5 : 0 }}>YES, PROCEED   </AcuminProCondensedBlack>
                      <FontAwesome style={{ color: '#000' }} name={'arrow-right'} size={16}></FontAwesome>
                    </View> }
                  action={ () => { this._carousel.snapToItem(2) }}
                  style={{ height: 50, marginTop: 30 }}
                />        
                <RebateButton 
                  text={ <View style={{ flexDirection: 'row' }}>
                      <AcuminProCondensedBlack style={{ fontSize: 16, letterSpacing: 3, paddingTop: ios ? 5 : 0 }}>NO, CHANGE MAIL</AcuminProCondensedBlack>
                    </View> }
                  action={ () => { this._carousel.snapToNext() }}
                  style={{ height: 50, marginTop: 20, backgroundColor: '#fff' }}
                />        
              </View>
            </View>
          </View>)
        break;
      case(1 == i.index) :
      return (<View style={{ }}>
          <View style={ styles.stepsWrapper }>
            <StepTitle title={ 'CHANGE & UPDATE EMAIL ADDRESS' } index={ i.item } />
            <View style={{ alignItems: 'center' }}>     
              <View style={{ width: '90%', alignSelf: 'center', marginTop: 20 }}>
                <InputField 
                  ref={ ref => this.email = ref } 
                  placeholder='Enter new email' 
                  value={ '' } 
                  baseColor={ '#939494' }
                  labelSpacing={ 0.1 }
                  renderLeftAccessory={ ev => <FontAwesome style={{ color: '#fff', height: 32, width: 32, top: ios?10:7.5 }} name={'envelope'} size={16} /> }
                />
                <RebateButton 
                  text={ <View style={{ flexDirection: 'row' }}>
                      <AcuminProCondensedBlack style={{ fontSize: 16, letterSpacing: 3, paddingTop: ios ? 5 : 0 }}>CHANGE & RESEND EMAIL</AcuminProCondensedBlack>
                    </View> }
                  action={ () => this._change(this.email.fieldRef.value(), 'change') }
                  style={{ height: 50, marginTop: 10, width: '90%' }}
                />
                <AcuminProCondensedSemiBold style={{ color: '#21e7b6', textAlign: 'center', marginTop: 10 }}>{ emailMessage.change }</AcuminProCondensedSemiBold>
              </View>      
            </View>
            <View style={{ alignItems: 'center', marginTop: 10 }}>     
              <View style={{ width: '80%', alignSelf: 'center', marginTop: 20, borderTopWidth: 0.25, borderTopColor: '#1fd0a4' }}>
                <View style={{ width: '90%', alignSelf: 'center', marginTop: 20 }}>
                  <AcuminProCondensed style={{ fontSize: 16, color: '#a8a8a8', marginTop: 5, textAlign: 'center' }}>
                    If your customer still hasn't received the email, don't worry, we still have their submission. 
                    Notify us below and we'll handle.
                  </AcuminProCondensed>
                </View>
                <RebateButton 
                  text={ <View style={{ flexDirection: 'row' }}>
                      <AcuminProCondensedBold style={{ fontSize: 13, letterSpacing: 2.5, paddingTop: ios ? 5 : 0 }}>NOTIFY ______ SUPPORT</AcuminProCondensedBold>
                    </View> }
                  action={ this._notify }
                  style={{ marginTop: 20, width: ios?'75%':'85%', backgroundColor: '#ffea00', height: 40 }}
                />
                <AcuminProCondensedSemiBold style={{ color: '#21e7b6', textAlign: 'center', marginTop: 10 }}>{ emailMessage.notify }</AcuminProCondensedSemiBold>
              </View>      
            </View>
          </View>
        </View>)
      break;
      case(2 == i.index) :
      return (<View style={{ }}>
          <View style={ styles.stepsWrapper }>
            <StepTitle title={ 'CHECK SPAM/JUNK' } index={ i.item } />
            <View style={{ alignItems: 'center' }}>     
              <View style={{ width: '90%', alignSelf: 'center', marginTop: 20 }}>
                <View style={{ width: '80%', alignSelf: 'center' }}>
                  <AcuminProCondensed style={{ fontSize: 16, color: '#a8a8a8', marginTop: 5 }}>
                    This is the most common cause of email issues, have your customer confirm email isn't in their junk/spam folder.
                  </AcuminProCondensed>
                </View>
                <RebateButton 
                  text={ <View style={{ flexDirection: 'row', paddingTop: 5, paddingBottom: 5 }}>
                      <AcuminProCondensedBlack style={{ fontSize: 16, letterSpacing: 3, paddingTop: ios ? 5 : 0 }}>NOT IN SPAM, PROCEED   </AcuminProCondensedBlack>
                      <FontAwesome style={{ color: '#000' }} name={'arrow-right'} size={16}></FontAwesome>
                    </View> }
                  action={ () => { this._carousel.snapToNext() }}
                  style={{ height: 50, marginTop: 10, width: '90%' }}
                />
              </View>      
            </View>
          </View>
        </View>)
      break;
      case(3 == i.index) :
      return (<View style={{ }}>
          <View style={ styles.stepsWrapper }>
            <StepTitle title={ 'LET\'S TRY RESENDING IT THEN...' } index={ i.item } />
            <View style={{ alignItems: 'center' }}>     
              <View style={{ width: '90%', alignSelf: 'center', marginTop: 20 }}>
                <RebateButton 
                  text={ <View style={{ flexDirection: 'row', paddingTop: 5, paddingBottom: 5 }}>
                      <AcuminProCondensedBlack style={{ fontSize: 16, letterSpacing: 3, paddingTop: ios ? 5 : 0 }}>RESEND EMAIL   </AcuminProCondensedBlack>
                      <FontAwesome style={{ color: '#000' }} name={'arrow-right'} size={16}></FontAwesome>
                    </View> }
                  action={ () => this._change(formVal.email, 'resend') }
                  style={{ height: 50, marginTop: 0, width: '90%' }}
                />
                <AcuminProCondensedSemiBold style={{ color: '#21e7b6', textAlign: 'center', marginTop: 10 }}>{ emailMessage.resend }</AcuminProCondensedSemiBold>
              </View>      
            </View>
            <View style={{ alignItems: 'center', marginTop: 10 }}>     
              <View style={{ width: '80%', alignSelf: 'center', marginTop: 20, borderTopWidth: 0.25, borderTopColor: '#1fd0a4' }}>
                <View style={{ width: '90%', alignSelf: 'center', marginTop: 20 }}>
                  <AcuminProCondensed style={{ fontSize: 16, color: '#a8a8a8', marginTop: 5, textAlign: 'center' }}>
                    If your customer still hasn't received the email, don't worry, we still have their submission. 
                    Notify us below and we'll handle.
                  </AcuminProCondensed>
                </View>
                <RebateButton 
                  text={ <View style={{ flexDirection: 'row' }}>
                      <AcuminProCondensedBold style={{ fontSize: 13, letterSpacing: 2.5, paddingTop: ios ? 7 : 0 }}>NOTIFY ______ SUPPORT</AcuminProCondensedBold>
                    </View> }
                  action={ this._notify }
                  style={{ marginTop: 20, width: ios?'75%':'85%', backgroundColor: '#ffea00', height: 40 }}
                />
                <AcuminProCondensedSemiBold style={{ color: '#21e7b6', textAlign: 'center', marginTop: 10 }}>{ emailMessage.notify }</AcuminProCondensedSemiBold>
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

  _change = (email, action) => {
    const { formVal } = this.props;
    if (!email) return
    this.setState({ isLoading: true, emailMessage: { change: '', resend: '', notify: '' }})
    if (validator.validate(email)){      
      xhr(Constants.expoConfig.extra.endpoints.dmtAjax, r => {
        console.log('dmtAjax', r.success)
        if (r.success) {
          this._resend(email, action)
        }
      }, {}, _serialize({action:'update_submission_email', token: formVal.token, email}), 'POST', { name: 'x-from', value: 'dppapp' })   
    } else {
      alert('The email you entered is invalid.')
      this.setState({ isLoading: false })
    }
  }

  _resend = (email, action) => {
    const { formVal } = this.props;
    xhr(Constants.expoConfig.extra.endpoints.dmtAjax, r => {
      console.log('dmtAjax', r.success)
      if (r.success) {
        this.setState({ emailMessage: { [action]: 'Email successfully sent.' }})
      } else {
        this.setState({ emailMessage: { [action]: 'The email failed to send, please try again.' }})
      }
      this.setState({
        isLoading: false
      })
    }, {}, _serialize({action:'resend_submission_email', token: formVal.token}), 'POST', { name: 'x-from', value: 'dppapp' }) 
  }   

  _notify = () => {
    const { formVal } = this.props;
    this.setState({ isLoading: true, emailMessage: { change: '', resend: '', notify: '' }})
    xhr(Constants.expoConfig.extra.endpoints.dmtAjax, r => {
      console.log('_notify', r.success)
      this.setState({
        isLoading: false,
        emailMessage: { notify: '______ support has been notified.' }
      })
    }, {}, _serialize({action:'send________notification', token: formVal.token}), 'POST', { name: 'x-from', value: 'dppapp' }) 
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
      <View>
        <View style={{ flexDirection: 'row' }}>
          <View style={{ flex: 0.20, justifyContent: 'center' }}><AcuminProCondensedSemiBold style={ styles.step }>STEP {index}</AcuminProCondensedSemiBold></View>
          <AcuminProCondensedSemiBold style={{ flex: 0.75, fontSize: 75, letterSpacing: 2.5, color: 'rgba(0, 0, 0, 0.35)', paddingTop: ios ? 5 : 0, textAlign: 'right' }}>0{index}</AcuminProCondensedSemiBold>
        </View>
        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
          <AcuminProCondensedSemiBold style={{ fontSize: 16, letterSpacing: 2.5, color: '#fff', marginTop: 15, textAlign: 'center' }}>{ title }</AcuminProCondensedSemiBold>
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
    fontSize: 13, 
    letterSpacing: 2.5, 
    color: '#a1a1a1', 
    paddingTop: ios?10:5, 
    backgroundColor: '#000', 
    marginTop: ios?-20:10, 
    textAlign: 'center',
    padding: 5
  },
  stepsWrapper: { 
    paddingBottom: 50, 
    marginLeft: 10, 
    marginRight: 10, 
    marginTop: 50, 
    marginBottom: 50, 
    backgroundColor: '#18191a',
    shadowOffset: { width: 0, height: 0 }, 
    shadowRadius: 35, 
    shadowOpacity: 1.0, 
    shadowColor: '#000',
    elevation: 100,
    minHeight: ViewportHeight/1.5
  }
});
