import React from 'react';
import { Platform, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { FontAwesome } from '../components/FontAwesome';

import IntroScreen from '../screens/IntroScreen';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/Home/Index';
import ActivityScreen from '../screens/Activity/Index';
import EarnScreen from '../screens/Earn/Index';
import MoreScreen from '../screens/More/Index';
import MoreSubpageScreen from '../screens/More/SubpageScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const ios = Platform.OS == 'ios' ;

export class AppNavigator extends React.Component {
  render() {
    return <NavigationContainer>     
      <Stack.Navigator initialRouteName="IntroStack" screenOptions={{ animation: 'none', headerShown: false }}>
        <Stack.Screen name="IntroStack" component={ IntroScreen } />
        <Stack.Screen name="LoginStack" component={ LoginScreen } />
        <Stack.Screen name="MainStack" component={ this._tabNavigator } />
      </Stack.Navigator>
    </NavigationContainer>
  }

  _tabNavigator = () => {
    const { tabBarItemStyle, tabBarLabelStyle, tabBarStyle  } = styles
    const icons = { HOME: 'tachometer-alt', ACTIVITY: 'line-chart', EARN: 'money-bill-wave', MORE: 'bars' }

    return <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => <FontAwesome style={[styles.fontAwesome, { color }]} name={ icons[route.name] } size={ size } />,
        tabBarInactiveTintColor: '#939494',
        tabBarActiveTintColor: '#fff',
        headerShown: false,
        tabBarItemStyle,
        tabBarLabelStyle,
        tabBarStyle
      })}
    >
      <Tab.Screen name="HOME" component={ HomeScreen } />
      <Tab.Screen name="ACTIVITY" component={ ActivityScreen } />
      <Tab.Screen name="EARN" component={ EarnScreen } />
      <Tab.Screen name="MORE" component={ MoreScreen } />
      <Tab.Screen name="MORE SUBPAGE" component={ MoreSubpageScreen } options={{ tabBarButton: ()=>null }} />
    </Tab.Navigator>
  }

}

const styles = StyleSheet.create({
  text: {
    color: '#fff',
    textAlign: 'center'
  },
  fontAwesome: {
    color: '#fff',
    alignSelf: 'center'
  },
  bottomNav: {
    letterSpacing: 2,
    fontSize: 12,
  },
  tabBarStyle: ios?{
    height: 100,
    backgroundColor: '#121212',
    fontFamily: 'acumin-pro-condensed-semi-bold',
    borderTopColor: 'transparent'
  }:{
    height: 75,
    backgroundColor: '#121212',
    fontFamily: 'acumin-pro-condensed-semi-bold',
    borderTopColor: 'transparent',
    paddingTop: 5,
    paddingBottom: 10
  },
  tabBarItemStyle: {
    backgroundColor: 'transparent',
    margin: ios?5:2.5,
    borderRadius: 0,
  },
  tabBarLabelStyle: {
    fontSize: 12,
    fontFamily: 'acumin-pro-condensed-semi-bold',
    textAlign: 'center',
    letterSpacing: 1
  }
});