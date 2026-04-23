import React from 'react';
import { Platform, SafeAreaView, StyleSheet, View } from 'react-native';
import { AppNavigator } from './navigation/AppNavigator';
import { NativeBaseProvider } from 'native-base';
import * as SplashScreen from 'expo-splash-screen';
import * as Icon from '@expo/vector-icons'
import { Asset } from 'expo-asset';
import * as Font from 'expo-font';
import * as SecureStore from 'expo-secure-store'
import { StatusBar } from 'expo-status-bar'

SplashScreen.preventAutoHideAsync();
const ios = Platform.OS == 'ios' ;
export default class App extends React.Component {
  state = {
    loadingComplete: false,
    safeAreaHeight: 0
  };

  componentDidMount = () => {
    this._loadResourcesAsync().then(()=> {
      this.setState({
        loadingComplete: true
      });
    });
  }

  render() {
    const { loadingComplete, safeAreaHeight } = this.state

    return <NativeBaseProvider>
      { !safeAreaHeight&&<SafeAreaView onLayout={ this._setSafeAreaHeight } /> }
      <StatusBar hidden={ ios?false:true } />
      <View style={styles.container}>
        { loadingComplete&&<AppNavigator /> }
      </View>
    </NativeBaseProvider>
  }

  _loadResourcesAsync = async () => {
    return Promise.all([
      Asset.loadAsync([
        require('./assets/images/login-logo3x.png'),
        require('./assets/images/splash-______.png'),
        require('./assets/images/pdf-file.png'),
        require('./assets/images/slide-icon.png'),
        require('./assets/images/home-logo-3x.png'),
        require('./assets/images/splash-______.png'),
        require('./assets/images/camera-border-cropped.png'),
        require('./assets/images/more-biker.png'),
        require('./assets/images/more-bg.png'),
        require('./assets/images/bike-burnout-activity.png'),
        require('./assets/images/tire-point-values-banner.png'),
        require('./assets/images/______-loader.gif'),
        require('./assets/images/review-banner.png'),
        require('./assets/rewards-app-intro.mp4'),
        require('./assets/svg/default.html'),
      ]),
      Font.loadAsync({
        // This is the font that we are using for our tab bar
        ...Icon.Ionicons.font,
        // We include SpaceMono because we use it in HomeScreen.js. Feel free
        // to remove this if you are not using it in your app
        'acumin-pro-condensed': require('./assets/fonts/AcuminPro-Condensed.otf'),
        'acumin-pro-condensed-medium': require('./assets/fonts/AcuminPro-CondensedMedium.otf'),
        'acumin-pro-condensed-bold': require('./assets/fonts/AcuminPro-CondensedBold.otf'),
        'acumin-pro-condensed-light': require('./assets/fonts/AcuminPro-CondensedLight.otf'),
        'acumin-pro-condensed-semi-bold': require('./assets/fonts/AcuminPro-CondensedSemiBold.otf'),
        'acumin-pro-condensed-black': require('./assets/fonts/AcuminPro-CondensedBlack.otf'),
        'acumin-pro-condensed-extra-light': require('./assets/fonts/AcuminPro-CondensedExtraLight.otf')
      }),
    ]);
  };

  _setSafeAreaHeight = async ({nativeEvent:{layout:{height:safeAreaHeight}}}) => {
    await SecureStore.setItemAsync('safeAreaHeight', safeAreaHeight.toString());
    this.setState({ safeAreaHeight })
  }

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});


/*
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { AppNavigator } from './navigation/AppNavigator'
import { NativeBaseProvider } from 'native-base';
//Constants.expoConfig.extra.endpoints
export default function App() {
  return <NativeBaseProvider>
    <View style={styles.container}>
      <AppNavigator />
    </View>
  </NativeBaseProvider>
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});

 npx eas build --local --platform ios
*/