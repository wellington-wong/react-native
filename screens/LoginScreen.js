import React from 'react';
import {
  Image,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
  TextInput,
  KeyboardAvoidingView,
  Alert,
  ActivityIndicator,
  Linking,
  Dimensions
} from 'react-native';

import { 
  AcuminProCondensed, 
  AcuminProCondensedBold,
  AcuminProCondensedLight,
  AcuminProCondensedSemiBold,
} from '../components/StyledText';

import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants'
import * as SecureStore from 'expo-secure-store'
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar'
import { decode as atob, encode as btoa } from 'base-64';
import { ModalComponent } from '../components/Modal';
import { RebateButton } from '../components/Earn/Form';
import { xhr, _serialize, _notifyH, SafeAreaSpacer } from '../components/Helper';
import { ActivityIndicatorComp } from '../components/ActivityIndicator';
import { FontAwesomeSolid } from '../components/FontAwesome';

const ios = Platform.OS == 'ios' ;
const verPnts = '1.1.114'
export default class LoginScreen extends React.Component {
  state = {
    data: [],
    isLoading: false,
    secureTextEntry: false,
    email: null,
    password: null,
    isChecked: true,
    deviceInfo: null,
    pushToken: null,
    loginMessage: null,
    showLoginModal: false,
    notifyMsg: null,
    verValChk: <View />,
    disLog: true,
    dpdMis: false,
    autLog: false,
    eyeIco: 'eye'
  }

  UNSAFE_componentWillMount = async () => { };


  componentDidMount = async () => {
    setTimeout(async()=>await SplashScreen.hideAsync(), 200)
    await SecureStore.setItemAsync('introDone', 'true');    
    //await SecureStore.deleteItemAsync('pushToken');    
    
    clearTimeout(this.timeout);

    // Stay logged in    
    let stayLoggedIn = await SecureStore.getItemAsync("stayLoggedIn");
    let allowAutoLogin = await SecureStore.getItemAsync("allowAutoLogin");
    let email = await SecureStore.getItemAsync("email");
    let password = await SecureStore.getItemAsync("password");
    let dealerFirstName = await SecureStore.getItemAsync("dealerFirstName");
    let dealerLastName = await SecureStore.getItemAsync("dealerLastName");
    let dpdn = await SecureStore.getItemAsync("dpdn");
    let country = await SecureStore.getItemAsync("country");
    let state = await SecureStore.getItemAsync("state");
    let userid = await SecureStore.getItemAsync("userid");
    let is_dad = await SecureStore.getItemAsync("is_dad");

    if (allowAutoLogin && stayLoggedIn == 'true' && email && password && dealerFirstName && dealerLastName && dpdn && country && state && userid && is_dad) {
      this.setState({ autLog: true })
    }
    
    // Setup local storage
    let rememberMe = true;
    if (rememberMe) {
      this.setState({isChecked: true });
      this.setState({email});
      this.setState({password});
    } else {
      this.setState({isChecked: false });
      await SecureStore.deleteItemAsync('email');    
      await SecureStore.deleteItemAsync('password');    
    }

    this._customPlaceholderEmail (true);
    this._customPlaceholderPassword (true);

    this.setState({
      deviceInfo: {
        deviceId: Constants.deviceId,
        deviceName: Constants.deviceName,
        deviceYearClass: Constants.deviceYearClass,
        platform: Constants.platform,
      },
      //pushToken: await SecureStore.getItemAsync("pushToken")
    });

    this._checkVersion()
    
    // Get push notification token
    this.registerForPushNotifications();

    //await Notifications.setBadgeNumberAsync(0);

  }

  render() {

    const { navigate } = this.props.navigation;
    const { data, disLog, dpdMis, eyeIco, isLoading, loginMessage, notifyMsg, secureTextEntry, showLoginModal, verValChk } = this.state;
    let { height, width } = Dimensions.get('window');
    
    return (
      <View style={[ styles.container,  { alignItems: 'center', borderTopColor: '#18191a', paddingTop: 0 }]}>
        <SafeAreaSpacer style={{ backgroundColor: 'transparent' }} />
        {/* this.state.disLog && <View style={{ height: '100%', width: '100%', position: 'absolute', zIndex: 9999 }}></View> */}
       <StatusBar style={ 'dark' } />
        <View style={{ alignItems: 'center', justifyContent: 'center', height: 200, marginTop: ((height < 600) ? 0 : 50), marginBottom: 20, width: '80%' }}>
          <Image source={ require('../assets/images/login-logo3x.png') } style={{ height: 110 }} resizeMode='contain' />
          <AcuminProCondensedSemiBold style={{ color: '#a0a0a0', marginTop: 20, fontSize: 16, letterSpacing: 2 }}>PRO DEALER PORTAL</AcuminProCondensedSemiBold>
          <AcuminProCondensedSemiBold style={{ fontSize: 35, letterSpacing: 9 }}>SIGN-IN</AcuminProCondensedSemiBold>
        </View>
        <View style={{ height: 300, width: '80%' }}>
          <KeyboardAvoidingView behavior="padding">
              <TextInput style = {[ styles.input, { maxHeight: 30 } ]} 
                autoCapitalize="none" 
                autoCorrect={false} 
                keyboardType='email-address' 
                returnKeyType="next" 
                onChangeText={(value) => this.setState({email: value})}
                value={this.state.email}
                underlineColorAndroid='transparent'
                onFocus={ this._customPlaceholderEmail.bind(this, false) }
                onBlur={ this._customPlaceholderEmail.bind(this, false, 'onBlur') }
              />
              <View>
                <TextInput style = {[ styles.input, { maxHeight: 30 } ]} 
                  returnKeyType="go" 
                  autoCapitalize="none" 
                  //secureTextEntry={ this.state.secureTextEntry }
                  secureTextEntry={ secureTextEntry }
                  onChangeText={(value) => this.setState({password: value})}
                  value={ this.state.password }
                  underlineColorAndroid='transparent'
                  onFocus={ this._customPlaceholderPassword.bind(this, false) }
                  onBlur={ this._customPlaceholderPassword.bind(this, false, 'onBlur') }
                />
                <TouchableOpacity style={{ position: 'absolute', right: 5, marginTop: 5 }} onPress={ ()=>this.setState({ eyeIco: eyeIco=='eye'?'eye-slash':'eye', secureTextEntry: eyeIco=='eye'?true:false }) }>
                  <FontAwesomeSolid name={ eyeIco } style={{ color: 'rgba(0, 0, 0, 1)' }} size={ 20 } />
                </TouchableOpacity>
              </View>
              <TouchableOpacity
                onPress={() => Linking.openURL(Constants.expoConfig.extra.websiteLinks.lostPassword)}
                style={{ alignSelf: 'flex-end' }}
              >
                <AcuminProCondensed style={ styles.forgotPass }>Forgot Password</AcuminProCondensed>
              </TouchableOpacity>
              <TouchableOpacity style={styles.buttonContainer} onPress={() => this._onPressButton(navigate)}>
                <AcuminProCondensedSemiBold style={styles.buttonText}>SIGN INTO MY ACCOUNT</AcuminProCondensedSemiBold>
              </TouchableOpacity> 
              {/*<CheckBox
                style={{ flex: 1, marginTop: 10, marginBottom: 10, }}
                onClick={()=>{
                  this.setState({
                      isChecked:!this.state.isChecked
                  })
                }}
                isChecked={this.state.isChecked}
                rightText={"Remember Me"}
                checkBoxColor="#fff"
                rightTextStyle={{ color: '#fff' }}
              />
              
              <AcuminProCondensed style={{ color: 'rgba(0, 0, 0, 1)', textAlign: 'center', lineHeight: 50, height: 50 }}>Not a ______ Pro Dealer Yet?</AcuminProCondensed>
              <TouchableOpacity
                onPress={() => Linking.openURL(Constants.expoConfig.extra.websiteLinks.requestInformation)}>
                <AcuminProCondensedSemiBold style={{ color: 'rgba(0, 0, 0, 1)', textAlign: 'center', borderWidth: 1, borderColor: '#fedb1b', lineHeight: 50, height: 50 }}>BECOME A PRO DEALER</AcuminProCondensedSemiBold>
              </TouchableOpacity>*/}
            </KeyboardAvoidingView>
          {isLoading && (
            <ActivityIndicator size="small" style={ styles.activityIndicator }
              color="#000"
             />
          )}
        </View>
        <ModalComponent hideClose={ true } showModal={ showLoginModal }>
          { !dpdMis && verValChk }
          { !disLog && dpdMis && <LoginModal email={ this.state.email } isLoading={ isLoading => this.setState({ isLoading }) } /> }
          { isLoading && <ActivityIndicatorComp color={ '#000' } customStyle={{ marginTop: 40 }} /> }
        </ModalComponent>
      </View>
    );
  }

  _onPressButton() {
    // backup test Start
    /*SecureStore.setItemAsync('email', this.state.email);
    SecureStore.setItemAsync('password', this.state.password);
    SecureStore.setItemAsync('isChecked', this.state.isChecked ? 'checked' : 'unchecked');
    SecureStore.setItemAsync('totalPoints', responseJsonStatic['user_points']);
    SecureStore.setItemAsync('dealerFirstName', responseJsonStatic['user'].first_name);
    SecureStore.setItemAsync('dealerLastName', responseJsonStatic['user'].last_name);
    SecureStore.setItemAsync('dealershipName', responseJsonStatic['entries'][0][0]);

    //this.insertInvoices(responseJsonStatic['entries']);

    navigate("HomeStack", {responseJsonStatic});*/
    // backup test End

    const { navigate } = this.props.navigation;

    // Make sure push notification token is available
    /*if (!this.state.pushToken && Constants.isDevice) {
      this.timeout = this.setTimeout(() => {        
        this._onPressButton();        
      }, 1000); //1 secondconst 
      return;
    }*/

    // Validation
    if ((!this.state.email && !this.state.password) || (this.state.email == 'EMAIL ADDRESS' && this.state.password == 'PASSWORD')) {
      return;
    } else if (!this.state.email) {
      Alert.alert('Error', 'The email address field is empty.');
    } else if (!this.state.password) {
      Alert.alert('Error', 'The password field is empty.');
    } else {      
      this.setState({ isLoading: true });
    }

    if (this.state.emailaddress == 'debug') {
      this.setState({ isLoading: false });
      navigate("DebugStack");
    } else if (this.state.email == 'rebate') {
      this.setState({ isLoading: false });
      navigate("RebateStack");
    } else if (this.state.email == 'ota') {
      this.setState({ isLoading: false });
      return alert('Allow auto login ' + this.state.pushToken)
    } else if (this.state.email == 'intro') {
      SecureStore.setItemAsync('introDone', 'false');  
      this.setState({ isLoading: false });        
      navigate("IntroStack");  
    } else if (this.state.email == 'notif') {
      navigate("DebugNotification");  
    } else if (this.state.email == 'tirefinder') {
      navigate("TireFinderMain");  
    } else if (this.state.email == 'bogocal') {
      navigate("Bogo");  
    } else {
      //console.log(this.state.deviceInfo);  
      
      let cred = this.state.email + ':' + this.state.password;
      fetch(Constants.expoConfig.extra.endpoints.me, {
        method: 'get', 
        headers: new Headers({
          'Authorization': 'Basic '+ btoa(cred), 
          'PushNotificationToken': this.state.pushToken 
          /*'DeviceId': JSON.stringify(this.state.deviceInfo.deviceId),
          'DeviceType': JSON.stringify(this.state.deviceInfo.platform),
          'DeviceInformation': JSON.stringify(this.state.deviceInfo)
          'DEVICE_ID': JSON.stringify(this.state.deviceInfo.deviceId),
          'DEVICE_NAME': JSON.stringify(this.state.deviceInfo.deviceName),
          'DEVICE_TYPE': JSON.stringify(this.state.deviceInfo.deviceYearClass),
          'DEVICE_PLATFORM': JSON.stringify(this.state.deviceInfo.platform)*/
        }),
      })
      .then((response) => response.json())
      .then( async (responseJson) => {
        this.setState({ isLoading: false });
        if (responseJson.message != undefined) {
          let wpError = 'Sign in failed, please try again.';
          switch (responseJson.code) {
            case ('invalid_username'):
              wpError = 'The email address is invalid.';
             break;
            case ('incorrect_password'):
              wpError = 'The password is incorrect.';
              break;
          }
          Alert.alert('Error', wpError);
          _notifyH( this.state.email + ' - login: ' + responseJson.message, {}, r=>{})
        } else {
          
          // For apple tester start
          let dpdn = ''
          if (this.state.email == 'johnmthomas') dpdn = 'D000'
          // For apple tester end
          
          try {
            await SecureStore.setItemAsync('email', this.state.email);
            await SecureStore.setItemAsync('password', this.state.password);
            await SecureStore.setItemAsync('isChecked', this.state.isChecked ? 'checked' : 'unchecked');
            await SecureStore.setItemAsync('totalPoints', '-');
            await SecureStore.setItemAsync('dealerFirstName', responseJson['data'].firstname);
            await SecureStore.setItemAsync('dealerLastName', responseJson['data'].lastname);
            await SecureStore.setItemAsync('dealershipName', responseJson.dealership_name);
            await SecureStore.setItemAsync('dpdn', (responseJson['data'].dpdn?responseJson['data'].dpdn:dpdn));
            await SecureStore.setItemAsync('city', responseJson.city?responseJson.city:'');
            await SecureStore.setItemAsync('country', responseJson.country);
            await SecureStore.setItemAsync('state', responseJson.state);
            await SecureStore.setItemAsync('userid', responseJson['data'].ID);
            await SecureStore.setItemAsync('phone', responseJson.phone?responseJson.phone.match(/\d/g).join(""):'');
            //await SecureStore.setItemAsync('is_dad', 'true');
            await SecureStore.setItemAsync('is_dad', responseJson.is_dad.toString());
            await SecureStore.setItemAsync('user_email', responseJson['data'].user_email);
            await SecureStore.setItemAsync('_wpnonce', responseJson.nonce?responseJson.nonce:'');
          } catch(err) {
            _notifyH( this.state.email + ' - login: SecureStore ' + err, {}, r=>{})
            alert('There was an error processing your login. Parts of the app might not be accessible.')
          }
          
          global.dpdn = (responseJson['data'].dpdn?responseJson['data'].dpdn:dpdn)

          if (!responseJson['data'].dpdn && !dpdn) { 
            this.setState({ showLoginModal: true, dpdMis: true }) 
          } else {
            //navigate("HomeStack", {responseJson});
            navigate("MainStack");
          }

          //this.insertInvoices(responseJson['entries']);
          //navigate("HomeStack", {responseJson});
        }
      })
      .catch((error) => {
        console.error(error);
      });
    }
  }

  validate(email) {    
    //console.log(email);
    let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/ ;
    if(reg.test(email) === false) {
      //console.log("Email is Not Correct");
      this.setState({email:email})
      return false;
    }
    else {
      this.setState({email:email})
      //console.log("Email is Correct");
    }
  }

  _customPlaceholderEmail (onLoad, prop) {
    if (this.state.email == 'EMAIL ADDRESS' && onLoad) {
    } else if (this.state.email == 'EMAIL ADDRESS' && !onLoad) {      
      this.setState({
        email: null
      });      
    } else if (!this.state.email && prop == 'onBlur') {
      this.setState({
        email: 'EMAIL ADDRESS'
      });      
    } else if (!this.state.email && onLoad) {
      this.setState({
        email: 'EMAIL ADDRESS'
      });      
    }
  }

  _customPlaceholderPassword (onLoad, prop) {
    if (this.state.password == 'PASSWORD' && onLoad) {
      this.setState({
        secureTextEntry: true
      });
    } else if (this.state.password == 'PASSWORD') {
      this.setState({
        secureTextEntry: false,
        password: null
      });      
    } else if (prop == 'onBlur' && !this.state.password) {  
      this.setState({
        secureTextEntry: false,
        password: 'PASSWORD'
      });      
    } else if (!this.state.password && onLoad) {  
      this.setState({
        secureTextEntry: false,
        password: 'PASSWORD'
      });      
    }
  }
  
  async registerForPushNotifications() {

      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      if (finalStatus !== 'granted') {
        console.log('Failed to get push token for push notification!');
        return;
      }
      const token = (await Notifications.getExpoPushTokenAsync({
        projectId: 'dfc4d4b0-ce59-11e8-ab15-9599daa242b8',
      })).data;
      this.setState({ pushToken: token });
      await Notifications.setBadgeCountAsync(0)

    if (Platform.OS === 'android') {
      Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF231F7C',
      });
    }

    return 
  }

  _checkVersion = () => {

      this.setState({
        verValChk: <View style={{ fontSize: 16, letterSpacing: 2, width: '100%', flex: 1, alignItems: 'center', justifyContent: 'center', alignSelf: 'center', backgroundColor: '#fff' }}>
            <View style={{ backgroundColor: '#000', width: '80%', borderRadius: 20 }}>
              <AcuminProCondensedSemiBold style={{ padding: 20, color: '#fff' }}>We have revised our rewards system for 2021 - please update your app in order to continue earning rewards!</AcuminProCondensedSemiBold>
              <RebateButton text={ <View style={{ }}>
                <AcuminProCondensedBold style={{ fontSize: 14, letterSpacing: 3, paddingTop: ios ? 5 : 0 }}>GO TO THE UPDATE PAGE</AcuminProCondensedBold>
                </View> }      
                action={ () => Linking.openURL(ios?'https://itunes.apple.com/us/app/______-pro-dealer/id1453075479':'http://play.google.com/store/apps/details?id=com.______.pro.dealer') }
                style={{ marginTop: 10, width: '90%', backgroundColor: '#ffea00', height: 45, marginBottom: 30 }}
              />
            </View>  
          </View>,
        showLoginModal:  (verPnts == Constants.expoConfig.version),
        disLog: (verPnts == Constants.expoConfig.version),
        isLoading: false
      })
      if (this.state.autLog) { this.props.navigation.navigate("MainStack") }
    //}, {}, {}, 'GET', { name: 'x-from', value: 'dppapp' }, true)
    
  }

}

class LoginModal extends React.Component {

  constructor() {
    super(); 
    this.state = { 
      emailMessage: { notified: '' }
    };
  }
  
  render () {
    const { email } = this.props
    const { emailMessage } = this.state

    return (
      <View style={{ fontSize: 16, letterSpacing: 2, width: '100%', flex: 1, alignItems: 'center', justifyContent: 'center', alignSelf: 'center', backgroundColor: '#fff' }}>
        <View style={{ backgroundColor: '#000', width: '80%', borderRadius: 20 }}>
          <AcuminProCondensedSemiBold style={{ padding: 20, color: '#fff' }}>Whoops, looks like your account is missing a Pro Dealer number. Hit the button below to report the issue to your rep. We'll send you an email to when your account is resolved.</AcuminProCondensedSemiBold>
          <RebateButton text={ <View style={{ }}>
            <AcuminProCondensedBold style={{ fontSize: 14, letterSpacing: 3, paddingTop: ios ? 5 : 0 }}>NOTIFY ______ SUPPORT</AcuminProCondensedBold>
            </View> }      
            action={ () => this._notify(email) }
            style={{ marginTop: 10, width: '90%', backgroundColor: '#ffea00', height: 45, marginBottom: 30 }}
          />
         <AcuminProCondensedSemiBold style={{ color: '#21e7b6', textAlign: 'center', marginTop: 10, marginBottom: 20, display: emailMessage.notified?'flex':'none' }}>{ emailMessage.notified }</AcuminProCondensedSemiBold>
        </View>  
      </View>  
    );
  }

  _notify = ( email, message ) => {
    this.props.isLoading( true )
    _notifyH( email + ' - login', {message}, r=>{
      this.setState({ emailMessage: { notified: 'Issue reported - thanks!' } })
      this.props.isLoading( false )
    })
  }

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  developmentModeText: {
    marginBottom: 20,
    color: 'rgba(0,0,0,0.4)',
    fontSize: 14,
    lineHeight: 19,
    textAlign: 'center',
  },
  getTitleText: {  
    alignItems: 'center',
    marginHorizontal: 50
  },
  contentContainer: {
    marginTop: '50%',
  },
  container: {
    padding: 20
  },
  input:{
    height: 40,
    backgroundColor: 'transparent',
    marginBottom: 10,
    paddingLeft: 10,
    paddingRight: 10,
    color: 'rgba(0, 0, 0, 1)',
    borderBottomWidth: 1,
    borderColor: 'rgba(213, 213, 213, 1)',
    fontFamily: 'acumin-pro-condensed-semi-bold',
    letterSpacing: 0,
    lineHeight: 16
  },
  buttonContainer:{
    backgroundColor: '#000',
    marginTop: 15,
    height: (Platform.OS == 'android' ? 50 : 45),
    borderRadius: 25
  },
  buttonText:{
    color: '#fff',
    textAlign: 'center',
    letterSpacing: 1.5,
    lineHeight: 50,
    height: 50
  },
  slide: {
    color: '#fff'
  },
  forgotPass: { 
    color: 'rgba(150, 150, 150, 1)', 
    textAlign: 'right', 
    letterSpacing: 0.5, 
    marginTop: 5,
  },
  activityIndicator: { 
    justifyContent: 'center',
    alignItems: 'center', 
    marginTop: 10
  }
});
