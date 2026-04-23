import React from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  FlatList,
  Linking,
  Animated,
  Easing,
  Image
} from 'react-native';
import Constants from 'expo-constants';
import * as Icon from '@expo/vector-icons';
import * as SecureStore from 'expo-secure-store';
import { StatusBar } from 'expo-status-bar'
import { decode as atob, encode as btoa } from 'base-64';
import { FontAwesome } from '../../components/FontAwesome';
import { SafeAreaSpacer } from '../../components/Helper';
import { 
  AcuminProCondensed, 
  AcuminProCondensedBold,
  AcuminProCondensedLight,
  AcuminProCondensedSemiBold,
} from '../../components/StyledText';

const ios = Platform.OS == 'ios' ;
export default class MoreScreen extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      allPoints: [],
      tirePoints: [],
      isLoading: true,
      images: [],
      isModalImage: false,
      isModalPDF: false,
      isModalVisible: false,
      animateHeight: new Animated.Value(0),
      index: 0,
      routes: [
        { key: 'first', title: 'TIRE POINTS' },
        { key: 'second', title: 'ALL POINTS' },
      ],
      showModal: false,
      hideClose: false,
      moreMenu: [
        //{title: 'TIRE POINT VALUES', key: 'tirePointValues'}, 
        //{title: 'FAQ', key: 'faq'}, 
        {title: '______ DOLLARS DISCLAIMER', key: 'pointsDisclaimer'}, 
        {title: 'APP SETTINGS', key: 'appSettings'}, 
        {title: 'PRIVACY', key: 'privacy'}, 
        {title: 'SIGN OUT', key: 'signOut'}, 
      ],
      moreRoutes: {
        login: 'LoginStack'
      },
      showModalCamera: false,      
      totalPoints: 0,
      dealerFirstName: '-',
      dealerLastName: '-',
      dealershipName: '-',
    }
  }
  
  componentDidMount = async () => {

    this.state.animateHeight.addListener(({value}) => this._value = value);

    this.setState({
      totalPoints: await SecureStore.getItemAsync("totalPoints"),
      dealerFirstName: await SecureStore.getItemAsync("dealerFirstName"),
      dealerLastName: await SecureStore.getItemAsync("dealerLastName"),
      dealershipName: await SecureStore.getItemAsync("dealershipName"),
      email: await SecureStore.getItemAsync("email"),
      password: await SecureStore.getItemAsync("password")
    });
    
    //return this.getPoints();

    this.props.navigation.addListener('didBlur', () => {
      clearInterval(this.interval);
    });  

    // Check for notifications
    //this.notifications._check();
    /*this.interval = setInterval(() => {
      //this.notifications._check();
    }, Constants.expoConfig.extra.notification.interval);*/
  }

  getPoints = async () => {
    
    let cred = this.state.email + ':' + this.state.password;
    fetch(Constants.expoConfig.extra.endpoints.points, {
      method: 'get', 
      headers: new Headers({
        'Authorization': 'Basic '+ btoa(cred), 
      })
    })
    .then((response) => response.json())
    .then((responseJson) => {
      let tirePoints = [];
      responseJson.map((item) => {
        if (item.entry.indexOf('Tire Sale') >= 0 && item.entry.indexOf('Invoice') >= 0) {
          tirePoints.push(item);
        }
      });
      this.setState({
        isLoading: false,
        allPoints: responseJson.slice(0, 25),
        tirePoints,
      }, function(){});
    })
    .catch((error) => {
      console.error(error);
    });

  }  

  render() {
    const { data, isLoading, dealerFirstName, dealerLastName, dealershipName, moreMenu, moreRoutes } = this.state;
    return(
      <View style={[ styles.container, { borderTopColor: '#18191a', backgroundColor: '#fff'  } ]}>
        <StatusBar style={ 'light' } />
        <SafeAreaSpacer style={{ backgroundColor: '#18191a' }} />
        <View style={{ alignItems: 'center', backgroundColor: '#18191a', height: ios?62.5:55, alignItems: 'center', justifyContent: 'center' }}>
          <AcuminProCondensedSemiBold style={{ letterSpacing: 2, color: '#fff', textAlign: 'center', top: ios?3:0 }}>{ 'MORE INFORMATION' }</AcuminProCondensedSemiBold>
        </View>
        <View style={{ alignItems: 'center', backgroundColor: '#f1f4f6' }}>
          <Image style={{ width: '55%', height: 155 }} resizeMode={'contain'} source={ require('../../assets/images/more-biker.png') } />
        </View>
        <View style={{ backgroundColor: '#f1f4f6', marginTop: -5 }}>
          <AcuminProCondensedSemiBold style={ styles.dealername }>{ (dealerFirstName + ' ' + dealerLastName).toUpperCase() }</AcuminProCondensedSemiBold>
          <AcuminProCondensedSemiBold style={ styles.dealership }>@{ dealershipName }</AcuminProCondensedSemiBold>
        </View>
        <View style={{ paddingTop: 15, paddingBottom: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: '#f1f4f6', flexDirection: 'row',  }}>
          <TouchableOpacity onPress={() => Linking.openURL(Constants.expoConfig.extra.websiteLinks.swagStore)} style={{ marginRight: 40, marginLeft: 40, flex: 1  }}>
            <AcuminProCondensedSemiBold style={ styles.spendRewards }>SPEND ______ DOLLARS</AcuminProCondensedSemiBold>
          </TouchableOpacity>
        </View>
        <FlatList
          data={moreMenu}
          renderItem={
            ({item}) => 
              <TouchableOpacity onPress={() => this._moreNavigate(item)}>
                <View style={{ borderBottomWidth: 1, flexDirection: 'row', borderBottomColor: '#efefef', paddingLeft: 40, paddingRight: 40 }}>
                  <AcuminProCondensedBold style={{ letterSpacing: 3, fontSize: 15, paddingBottom: ((Platform.OS == 'ios') ? 10 : 17), paddingTop: 17, justifyContent: 'center' }}>{item.title}</AcuminProCondensedBold>
                  {(item.key == 'signOut') ? <View style={{ justifyContent: 'center', marginLeft: 10 }}><FontAwesome name="sign-out" size={20}></FontAwesome></View> : null}
                  <View style={{ flex: 1, justifyContent: 'center', marginLeft: 10, alignItems: 'flex-end' }}>
                    <FontAwesome name="angle-right" size={20} style={{  }}></FontAwesome>
                  </View>
                </View>
              </TouchableOpacity>
          }
          style={{ backgroundColor: '#fff', marginBottom: 10 }}
        />
        <View style={{ alignItems: 'flex-end' }}>
          <AcuminProCondensedSemiBold style={{ letterSpacing: 2 }}>V{ Constants.expoConfig.version }{ (Constants.expoConfig.slug=='______')?'L':'T' } </AcuminProCondensedSemiBold>
        </View>
        {/*<Notification ref={ instance => { this.notifications = instance }} />*/}
      </View>
    );
  }

  startInterval = () => {    
    this.interval = setInterval(() => {
      //this.notifications._check();
    }, Constants.expoConfig.extra.notification.interval);
  };

  _navigate = (route, params) => {
    this.props.navigation.setParams(params);
    this.props.navigation.navigate(route, params);
  }

  toggleModal = () => {
    this.setState ({
      showModal: !this.state.showModal
    });
  };

  _toggleClose = (bool) => {
    this.setState({
      hideClose: bool
    });
  }

  _moreNavigate = async (item) => {
    switch(true) {
      /*case (item.key == 'tirePointValues'): 
        break;
      case (item.key == 'faq'): 
        this._navigate('MoreSubpageStack')
        break;
      case (item.key == 'pointsDisclaimer'): 
        this._navigate('MoreSubpageStack')
        break;
      case (item.key == 'appSettings'): 
        this._navigate('MoreSubpageStack')
        break;
      case (item.key == 'privacy'): 
        this._navigate('MoreSubpageStack')
        break;*/
      case (item.key == 'signOut'):
        this._navigate(this.state.moreRoutes.login);
        break;
      case (item.key != 'signOut'):
        this._navigate('MORE SUBPAGE');
        break;
    }
    
    if (item.key != 'signOut') {
      this._navigate('MORE SUBPAGE', {subpageTitle: item.title, pageKey: item.key });
    }

    await SecureStore.setItemAsync('moreSubpageTitle', item.title); 
    await SecureStore.setItemAsync('moreSubpageKey', item.key); 
  }

}

class Item extends React.Component {
  constructor() {
    super(); 
    this.state = { 
      animation: new Animated.Value(0),
      spinValue: new Animated.Value(0),
    };
  }

  componentDidMount = () => {
    this.state.animation.addListener(({value}) => this._value = value);
  }

  startAnimation (){
    if (this.state.animation._value == 0) {
      Animated.timing(this.state.animation, { toValue: 15, duration: 250, useNativeDriver: true }).start();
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
      Animated.timing(this.state.animation, { toValue: 0, duration: 500, useNativeDriver: true }).start();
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
    const { values } = this.props;
    const spin = this.state.spinValue.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', '-180deg']
    });

    if (values.review_status == 'denied') {
      return (
        <View>
          <TouchableOpacity style={{ flexDirection: 'row', width: '100%'}} onPress={() => this.startAnimation()}>
            <Text style={styles.activityText}>Status: {values.review_status} </Text>
            <Animated.View
            style={{transform: [{rotate: spin}], marginTop: -10, padding: 3 }}>
              <Icon.Ionicons style={{ color: '#fff' }} name={Platform.OS === 'ios' ? 'ios-arrow-dropup' : 'md-arrow-dropup'} size={26} color={'#ff0000'} />
            </Animated.View>
          </TouchableOpacity>
          <Animated.View style={{ height: this.state.animation }}>
            <Text style={styles.activityText}>{values.name}</Text>
          </Animated.View>
        </View>
      );
    } else {
      return null;
    }
  }

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  input:{
      height: 40,
      backgroundColor: 'rgba(225,225,225,0.2)',
      marginBottom: 10,
      padding: 10,
      color: '#fff'
  },
  buttonContainer:{
      backgroundColor: '#2980b6',
      paddingVertical: 15
  },
  buttonText:{
      color: '#fff',
      textAlign: 'center',
      fontWeight: '700'
  },
  closeButton: {
    alignSelf: 'flex-end',
    height: 50,
    width: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 35,
    marginRight: 15,
    padding: 2
  },
  closeButton__text: {
    backgroundColor: 'transparent',
    fontSize: 35,
    lineHeight: 35,
    color: '#000',
    textAlign: 'center',
  },
  activityText: {
    color: '#fff'
  },
  ionicons: {
    color: '#fff'
  },
  text: {
    color: '#fff'  
  },
  selectedTabTextStyle: {
    color: '#000'
  },
  label: {
    color: '#fff'
  },
  dealername: { 
    letterSpacing: 2, 
    color: 'rgba(0, 0, 0, 1)', 
    textAlign: 'center', 
    marginTop: 5, 
    fontSize: 25, 
    height: 25 
  },
  dealership: { 
    letterSpacing: 2, 
    color: 'rgba(0, 0, 0, 0.5)', 
    textAlign: 'center', 
    marginTop: 5, 
    fontSize: 13, 
    height: 15 
  },
  spendRewards: { 
    letterSpacing: 2, 
    backgroundColor: '#6fedce', 
    fontSize: 16, 
    lineHeight: 50, 
    height: 48,
    textAlign: 'center',
  }
});
