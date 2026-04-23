import React from 'react';
import {
  Modal,
  TouchableOpacity,
  StyleSheet,
  Text,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { HStack, Center, Container, Button } from 'native-base';
import { 
  AcuminProCondensed, 
  AcuminProCondensedBold,
  AcuminProCondensedLight,
  AcuminProCondensedSemiBold,
  AcuminProCondensedBlack
} from './StyledText';

const HIT_SLOP = {top: 15, left: 15, right: 15, bottom: 15};
const ios = Platform.OS == 'ios' ;

export class RebateHeader extends React.Component {

  constructor (props){
    super (props);
  }

  render (){
    const { leftAct, leftHidden, leftIco, leftIcoSze, rightAct, rightIco, rightHidden, text, } = this.props;
	  
    return (    
      <HStack style={{ backgroundColor: '#121212', borderBottomWidth: 0, borderBottomColor: '#353b3c' }}>
        <Center style={{ flex: 0.25, alignItems: 'flex-start' }}>
          { !leftHidden && <Button hasText transparent  onPress={ () => leftAct ? leftAct() : {} } style={{ backgroundColor: 'transparent' }}>
            <Ionicons name={ leftIco ? leftIco : 'ios-arrow-back' } size={ leftIcoSze ? leftIcoSze : 27.5 } color="#fff"  style={{ textAlign: 'center', width: 30, height: 30, padding: 0 }} />
          </Button> }
        </Center>
        <Container style={{ flex: 0.5, alignItems: 'center', justifyContent: 'center' }}>
          <AcuminProCondensedSemiBold style={{ letterSpacing: 2, color: '#fff' }}>{ text }</AcuminProCondensedSemiBold>
        </Container>
        <Center style={{ flex: 0.25 }}>
          { !rightHidden && <Button hasText transparent onPress={ ev => rightAct ? rightAct() : null } style={{  backgroundColor: 'transparent' }}>
            <Text style={{ color: '#fff', fontSize: 16 }}>Done</Text>
          </Button> }
        </Center>
      </HStack>
    );
  }

}

const styles = StyleSheet.create ({
});