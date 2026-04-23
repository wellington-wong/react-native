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
import { RebateHeader } from '../Header';
import { FontAwesome, FontAwesomeSolid } from '../../components/FontAwesome';
import { 
  AcuminProCondensed, 
  AcuminProCondensedBold,
  AcuminProCondensedLight,
  AcuminProCondensedSemiBold,
  AcuminProCondensedBlack
} from '../../components/StyledText';

const { width: ViewportWidth, height: ViewportHeight } = Dimensions.get('window');
const ios = Platform.OS == 'ios' ;
export class EligibleTires extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
    };
  }

  componentDidMount = async () => { } 

  render() {
    const { eligibleTires } = this.props;
    let tires = eligibleTires.map( tire => { return { name: tire }})

    return (
      <View style={{ flex: 1, backgroundColor: '#18191a' }}>{ this.state.isLoading && <ActivityIndicator size="small" color={'#000'} style={{ position: 'absolute', left: '47.5%', zIndex: 5, top: '75%' }} /> }
        <RebateHeader text={ 'ELIGIBLE TIRES' } leftAct={ () => this.props.leftAct() } rightHidden={ true } />
        <ScrollView>
          <View style={{ marginTop: 0 }}>
              <View style={{ justifyContent: 'center', alignItems: 'center', width: '90%', alignSelf: 'center' }}>
                <View style={{ width: '100%', alignItems: 'center', marginTop: 40, marginBottom: 40 }}>   
                  <Image source={ require('../../assets/images/eligible-tire-img.png') } style={{ width: 40, height: 40 }} />
                </View>
                <View style={{ alignItems: 'center', marginBottom: 40 }}>  
                  <AcuminProCondensedSemiBold style={{ color: '#fff', letterSpacing: 2, fontSize: 18, textAlign: 'center' }}>REBATE IS VALID FOR{ "\n" }THE TIRES BELOW</AcuminProCondensedSemiBold>
                </View>
                <View style={{ width: '100%', paddingBottom: 50 }}>   
                  { tires.map(({name: tire }, i) => <View key={i} style={{ flexDirection: 'row', padding: 3, width: '90%', alignSelf: 'center' }}>
                        <FontAwesomeSolid name={ 'caret-right' } size={ 20}  style={{ color: 'rgba(255, 255, 255, 0.11)', marginRight: 20 }} />
                        <AcuminProCondensed style={{ color: '#fff', fontSize: 16, letterSpacing: 1, paddingTop: ios?4:0 }}>{ tire }</AcuminProCondensed>
                      </View> )}         
                </View>   
              </View>
            </View>
        </ScrollView>
      </View> 
    )
  }

  navigate = (route, params) => {
    const { navigate } = this.props.navigation;
    navigate(route, params);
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
    shadowColor: '#000'
  }
});
