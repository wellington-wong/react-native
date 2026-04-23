import React from 'react';
import {
  Modal,
  TouchableOpacity,
  StyleSheet,
  Text,
  Platform,
  ActivityIndicator,
  Dimensions
} from 'react-native';
import { FontAwesome } from '../components/FontAwesome';
import { isIphoneX } from 'react-native-iphone-x-helper';

const HIT_SLOP = {top: 15, left: 15, right: 15, bottom: 15};
const { width: ViewportWidth, height: ViewportHeight } = Dimensions.get('window');
export class ActivityIndicatorComp extends React.Component {

  constructor (props){
    super (props);
  }

  render (){
    const { customStyle, color } = this.props;
	  
    return (    
      <ActivityIndicator size="large" color={ color?color:'#fff' } style={[ styles.indicator, customStyle ]} />
    );
  }

}

const styles = StyleSheet.create ({
  indicator: {
    position: 'absolute',
    alignSelf: 'center',
    zIndex: 5,
    top: ViewportHeight/2
  }
});