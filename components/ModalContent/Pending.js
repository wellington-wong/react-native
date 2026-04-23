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
} from 'react-native';
import Constants from 'expo-constants'
import { parse } from 'node-html-parser';
import { RebateHeader } from '../Header';
import { FontAwesome, FontAwesomeSolid } from '../../components/FontAwesome';
import { InputField, RebateButton } from '../../components/Earn/Form';
import { xhr, _serialize } from '../../components/Helper';
import validator from 'email-validator'
import { ActivityIndicatorComp } from '../../components/ActivityIndicator';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { 
  AcuminProCondensed, 
  AcuminProCondensedBold,
  AcuminProCondensedLight,
  AcuminProCondensedSemiBold,
  AcuminProCondensedBlack
} from '../../components/StyledText';

const { width: ViewportWidth, height: ViewportHeight } = Dimensions.get('window');
const ios = Platform.OS == 'ios' ;
export class Pending extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      emailMessage: {
        change: '',
        resend: ''
      }
    };
  }

  componentDidMount = async () => { }

  render() {
    const { rebate } = this.props;
    const { emailMessage } = this.state;

    return (
      <View style={{ flex: 1, backgroundColor: '#18191a' }}>{ this.state.isLoading && <ActivityIndicatorComp /> } 
        <RebateHeader text={ 'REBATE PENDING' } leftAct={ () => this.props.leftAct() } rightHidden={ true } />
        <KeyboardAwareScrollView>
          <View style={{ marginTop: 0 }}>
              <View style={{ justifyContent: 'center', alignItems: 'center', width: '90%', alignSelf: 'center' }}>
                <View style={{ flex: 1, width: '100%' }}> 
                  <View style={{ backgroundColor: 'rgba(0, 0, 0, 0.53)', paddingTop: 30, paddingBottom: 30, marginTop: 20, justifyContent: 'center' }}>                      
                    <View style={{ width: '90%', alignSelf: 'center', alignItems: 'center' }}>
                      <FontAwesome name={'exclamation-circle'} color={'#fedb1b'} size={30} />
                          <AcuminProCondensed style={{ color: '#fff', fontSize: 24, textAlign: 'center', marginTop: 30 }}>{ (rebate.first_name + ' ' + rebate.last_name).toUpperCase() } HAS NOT YET CONFIRMED REBATE TERMS.</AcuminProCondensed>
                      <View style={{ borderWidth: 1, borderColor: '#21e7b6', borderRadius: 10, paddingTop: ios?5:0, width: '90%', alignItems:'center', marginTop: 20 }}>
                          <AcuminProCondensedLight numberOfLines={1} style={{ color: '#6fedce', letterSpacing: 2, fontSize: 21, padding: 15 }}>{ rebate.email.toUpperCase() }</AcuminProCondensedLight>
                      </View>
                      <AcuminProCondensed style={{ color: '#fff',  fontSize: 17, padding: 10, width: '90%', textAlign: 'center', marginTop: 20 }}>
                        ______ Customer Service follows up on all pending rebates, <Text style={{ color: '#959595'}}>but if you'd like to support your customer directly, it can expedite the process - it is optional.</Text>
                      </AcuminProCondensed>
                    </View>
                  </View>                    

                  {/* 1 */}
                  <View style={ styles.actions }>                      
                    <View style={{ position: 'absolute', right: 10, top: 10 }}>
                      <AcuminProCondensedSemiBold style={[ styles.defaultSemiBold, styles.pendingNumbers ]}>1</AcuminProCondensedSemiBold>
                    </View>          
                    <View style={{ width: '85%', alignSelf: 'center' }}> 
                      <View style={{ marginTop: 10 }}>
                        <AcuminProCondensedSemiBold style={[ styles.defaultSemiBold, { fontSize: 16 } ]}>CHECK JUNK/SPAM</AcuminProCondensedSemiBold>
                        <AcuminProCondensed style={{ fontSize: 16, color: '#b5b5b5', marginTop: 5 }}>
                          This is the most common cause of email issues, have your customer confirm email isn't in their junk/spam folder.
                        </AcuminProCondensed>
                      </View>
                    </View>
                  </View>    

                  {/* 2 */}
                  <View style={ styles.actions }>                      
                    <View style={{ position: 'absolute', right: 10, top: 10 }}>
                      <AcuminProCondensedSemiBold style={[ styles.defaultSemiBold, styles.pendingNumbers ]}>2</AcuminProCondensedSemiBold>
                    </View>          
                    <View style={{ width: '85%', alignSelf: 'center' }}> 
                      <View style={{ marginTop: 10 }}>
                        <AcuminProCondensedSemiBold style={[ styles.defaultSemiBold, { fontSize: 16 } ]}>RESEND EMAIL</AcuminProCondensedSemiBold>
                        <AcuminProCondensed style={{ fontSize: 16, color: '#b5b5b5', marginTop: 5 }}>
                          Trigger a resend to { rebate.email }.
                        </AcuminProCondensed>
                      </View>
                    </View>
                    <RebateButton 
                      text={ <View style={{ flexDirection: 'row' }}>
                          <AcuminProCondensedSemiBold style={{ fontSize: 16, letterSpacing: 2, paddingTop: ios ? 5 : 0 }}>RESEND EMAIL</AcuminProCondensedSemiBold>
                        </View> }
                        action={ () => this._change(rebate.email, 'resend') }
                      style={{ marginTop: 20 }}
                    />
                    <AcuminProCondensedSemiBold style={{ color: '#21e7b6', textAlign: 'center', marginTop: 10 }}>{ emailMessage.resend }</AcuminProCondensedSemiBold>
                  </View>    

                  {/* 3 */}
                  <View style={[ styles.actions, { marginBottom: 40 }]}>
                    <View style={{ position: 'absolute', right: 10, top: 10 }}>
                      <AcuminProCondensedSemiBold style={[ styles.defaultSemiBold, styles.pendingNumbers ]}>3</AcuminProCondensedSemiBold>
                    </View>          
                    <View style={{ width: '85%', alignSelf: 'center' }}> 
                      <View style={{ marginTop: 10 }}>
                        <AcuminProCondensedSemiBold style={[ styles.defaultSemiBold, { fontSize: 16 } ]}>CHANGE EMAIL</AcuminProCondensedSemiBold>
                        <AcuminProCondensed style={{ fontSize: 16, color: '#b5b5b5', marginTop: 5 }}>
                          If the email address is incorrect or customer wants to try an alternative, update their email address
                          below to resend an email.
                        </AcuminProCondensed>
                      </View>
                    </View>
                    <View style={{ width: '90%', alignSelf: 'center', marginTop: 20 }}>
                      <InputField 
                        ref={ ref => this.email = ref } 
                        placeholder='Enter new email' 
                        value={ '' } 
                        renderLeftAccessory={ ev => <FontAwesome style={{ color: '#fff', padding: 15, paddingLeft: 5 }} name={'envelope'} size={16} /> }
                      />
                      <RebateButton 
                        text={ <View style={{ flexDirection: 'row' }}>
                            <AcuminProCondensedSemiBold style={{ fontSize: 16, letterSpacing: 2, paddingTop: ios ? 5 : 0 }}>CHANGE & RESEND EMAIL</AcuminProCondensedSemiBold>
                          </View> }
                        action={ () => this._change(this.email.fieldRef.value(), 'change') }
                        style={{ marginTop: 10, width: '90%' }}
                      />
                      <AcuminProCondensedSemiBold style={{ color: '#21e7b6', textAlign: 'center', marginTop: 10 }}>{ emailMessage.change }</AcuminProCondensedSemiBold>
                    </View>
                  </View>    

                </View>   
              </View>
            </View>
        </KeyboardAwareScrollView>
      </View> 
    )
  }

  navigate = (route, params) => {
    const { navigate } = this.props.navigation;
    navigate(route, params);
  }

  _change = (email, action) => {
    const { rebate } = this.props;
    if (!email) return
    this.setState({ isLoading: true, emailMessage: { change: '', resend: '' }})
    if (validator.validate(email)){      
      xhr(Constants.expoConfig.extra.endpoints.dmtAjax, r => {
        console.log('dmtAjax', r.success)
        if (r.success) {
          this._resend(email, action)
        }
      }, {}, _serialize({action:'update_submission_email', token: rebate.token, email}), 'POST', { name: 'x-from', value: 'dppapp' })   
    } else {
      alert('The email you entered is invalid.')
      this.setState({ isLoading: false })
    }
  }

  _resend = (email, action) => {
    const { rebate } = this.props;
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
    }, {}, _serialize({action:'resend_submission_email', token: rebate.token}), 'POST', { name: 'x-from', value: 'dppapp' }) 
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
  defaultSemiBold: { 
    color: '#fff', 
    letterSpacing: 2,
    fontSize: 16
  },
  pendingNumbers: { 
    textAlign: 'center',
    height: 40, 
    width: 40, 
    borderRadius: 20, 
    fontSize: 18, 
    borderWidth: 1, 
    borderColor: 'rgba(255, 255, 255, 0.57)', 
    color: '#21e7b6',
    paddingTop: ios?11:8,
    paddingLeft: ios?1:0
  },
  actions: { 
    backgroundColor: '#18191a', 
    paddingTop: 30, 
    paddingBottom: 40, 
    marginTop: 40, 
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 0 }, 
    shadowRadius: 35, 
    shadowOpacity: 1.0, 
    shadowColor: '#000',
    elevation: 100
  }
});
