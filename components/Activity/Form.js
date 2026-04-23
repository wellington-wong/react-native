import React from 'react';
import {
  StyleSheet,
  Platform,
  View,
  Dimensions
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { FontAwesome, FontAwesomeSolid } from '../../components/FontAwesome';
import { TextField, FilledTextField, OutlinedTextField } from 'react-native-material-textfield';
import moment from 'moment';
import { Button, Center } from 'native-base';
import Carousel from 'react-native-snap-carousel';
import { 
  AcuminProCondensed, 
  AcuminProCondensedLight,
  AcuminProCondensedSemiBold,
} from '../../components/StyledText';

const ios = Platform.OS == 'ios' ;
const { width: ViewportWidth, height: ViewportHeight } = Dimensions.get('window');

export class RebateButton extends React.Component {

  constructor (props){
    super (props);
  }

  render (){
    const { leftIcon, text, icon, action } = this.props;
	  
    return (    
        <Button onPress={ action } rounded style={[ { backgroundColor: '#21e7b6', width: '80%', justifyContent:'center', alignSelf: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowRadius: 20, shadowOpacity: 1.0 }, { ...this.props.style }]}>
            { leftIcon }{ text }{ icon }
        </Button>
    );
  }

}

export class RebateSearch extends React.Component {
  constructor (props){ super (props); }
  
  render () {
    const { trigSer } = this.props;

    return (          
      <View style={{ width: '65%' }}>       
        <TextField
          label={ 'Search name or invoice #' }
          keyboardType={ 'default' }
          returnKeyType={ 'done' }
          onSubmitEditing={this.onSubmit}
          ref={ ref => this.fieldRef = ref }
          tintColor={ 'rgba(0, 0, 0, 1)' }
          baseColor={ 'rgba(0, 0, 0, 1)' }
          value={ '' }
          lineWidth={ 0 }
          activeLineWidth={ 0 }
          textColor={ 'rgba(0, 0, 0, 1)' }
          inputContainerPadding={ 50 }
          containerStyle={{ width: '100%', padding: 10, paddingTop: 20 }}
          inputContainerStyle={{
            borderRadius: 15,
            backgroundColor: 'rgba(255, 255, 255, 1)',
            paddingLeft: 15,
            paddingTop: 0,
            margin: 5,
            borderBottomWidth: 0,
            height: 45,
          }}
          style={{
            fontFamily: 'acumin-pro-condensed',
            top: -10,
            fontSize: 15
          }}
          labelTextStyle={{
            fontFamily: 'acumin-pro-condensed',
            fontSize: 15,
            left: 0,
            width: '200%',
            top: 5
          }}
          contentInset={{
            label: 2.5,
            input: 0
          }}
          renderLeftAccessory={ ev => <FontAwesome style={{ color: '#000', padding: 15, paddingLeft: 5 }} name={'search'} size={16} /> }
          onChangeText={ (str) => trigSer(str) }
        />
      </View>
    );
  }
}

export class RebatePicker extends React.Component {
  constructor (props){ 
    super (props); 
    this.state = {
      rebOffSel: null,
      showRebOffPckr: 0,
      rebPckrLab: 'All rebates'
    }
  }
  
  render () {
    const { rebOffSel, rebPckrLab, showRebOffPckr } = this.state
    const { rebOffers } = this.props

    return (      
      <View style={{ width: '35%', justifyContent: 'center' }}>   
        <Button onPress={ ev => this.setState({ showRebOffPckr: 1 }) } style={{ borderRadius: 15, padding: 15, backgroundColor: '#21e7b6', width: '90%', borderColor: '#21e7b6' }}>
          <View style={{ flexDirection: 'row', paddingTop: 5, paddingBottom: 5 }}>
            <AcuminProCondensed style={{ color: '#000', fontSize: 16, width: '80%' }} numberOfLines={ 1 }>
            { rebPckrLab?rebPckrLab:'All rebates' }
            </AcuminProCondensed>
            <FontAwesomeSolid style={{ color: '#000', marginLeft: 10 }} name={'caret-down'} size={16} />
          </View>
          <View style={{ paddingLeft: 10, paddingRight: 10, width: ios?'250%':'200%', backgroundColor: '#fff', position: 'absolute', opacity: ios?showRebOffPckr:0, borderRadius: 20, right: ios?'0%':-50, display: ios?(showRebOffPckr?'flex':'none'):'flex' }}> 
            <Picker
              mode="dialog"
              style={{ width: '100%', margin: 0, height: ios?150:45 }} itemStyle={{ height: ios?150:45, fontFamily: 'acumin-pro-condensed' }}
              selectedValue={ this.state.rebOffSel }
              onValueChange={(val, ind) => {
                if (!val || val=='undefined') return
                this.setState({ 
                  rebOffSel: val, 
                  showRebOffPckr: 0, 
                  rebPckrLab: rebOffers[ind-1].rebate_name
                }, ()=>this.props.rebPcked(val) )
                //console.log(rebOffers[ind])
                //rebOffers.map(rOff=>console.log(rOff.rebate_name))
              }}
            > 
              <Picker.Item label={ 'Select a rebate '} style={{  }} />
              { rebOffers.map(r =><Picker.Item key={ r.id } label={ r.rebate_name } value={ r.id } style={{  }} />) }
            </Picker>
          </View>
        </Button>
      </View>
    );
  }
}

export class RebateCarousel extends React.Component {
  constructor (props){ super (props); }
  
  render () {
    const { totals, rebateOffers } = this.props;

    return (      
      <View style={{ left: 20 }}> 
        <Carousel 
          ref={ (c) => this._carousel = c }
          data={ rebateOffers }
          renderItem={ rebate => <View style={{ }}>
            <View key={ rebate.id } style={{ marginLeft: 0, marginRight: ios?12.5:17.5, backgroundColor: 'rgba(0, 0, 0, 0.4)', height: 285 }}>
              <View style={{ padding: 30, justifyContent: 'center', marginTop: 10 }}>
                <AcuminProCondensedSemiBold style={{ fontSize: 15, letterSpacing: 1.5, color: 'rgba(255, 255, 255, 0.34)', paddingTop: ios ? 5 : 0 }}>{ moment(rebate.item.start).format('MM/DD/YY') } - { moment(rebate.item.end).format('MM/DD/YY') }</AcuminProCondensedSemiBold>
                <AcuminProCondensedSemiBold style={{ fontSize: 22, letterSpacing: 3, color: '#fff', marginTop: 10 }} numberOfLines={2}>{ rebate.item.rebate_name.toUpperCase() }</AcuminProCondensedSemiBold>
              </View>
              <View style={{ flexDirection: 'row', borderTopWidth: 1, borderTopColor: '#194a40', width: '90%', alignSelf: 'center', justifyContent: 'center', paddingTop: 20 }}>
                <Center style={{ width: '50%' }}>                      
                  <View style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)', borderRadius: 20, width: '95%', alignItems: 'center', paddingTop: 10, paddingBottom: 10, height: 90 }}>
                    <AcuminProCondensedSemiBold style={{ fontSize: 15, letterSpacing: 1, color: 'rgba(255, 255, 255, 0.57)', paddingTop: ios ? 5 : 0 }}>POINTS EARNED</AcuminProCondensedSemiBold>
                    <AcuminProCondensedLight style={{ fontSize: 40, color: '#21e7b6', paddingTop: ios ? 5 : 0 }}>{ (totals && rebate.item && rebate.item.rebate_name && totals.rebate_submission[rebate.item.rebate_name]) ? totals.rebate_submission[rebate.item.rebate_name].sum : 0 }</AcuminProCondensedLight>
                  </View>
                </Center>
                <Center style={{ width: '50%' }}>                    
                  <View style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)', borderRadius: 20, width: '95%', alignItems: 'center', paddingTop: 10, paddingBottom: 10, height: 90 }}>
                    <AcuminProCondensedSemiBold style={{ fontSize: 15, letterSpacing: 1, color: 'rgba(255, 255, 255, 0.57)', paddingTop: ios ? 5 : 0 }}>SUBMISSIONS</AcuminProCondensedSemiBold>
                    <AcuminProCondensedLight style={{ fontSize: 40, color: '#fff', paddingTop: ios ? 5 : 0 }}>{ (totals && rebate.item.rebate_name && totals.rebate_submission[rebate.item.rebate_name]) ? totals.rebate_submission[rebate.item.rebate_name].count : 0 }</AcuminProCondensedLight>
                  </View>
                </Center>
              </View>
            </View>
          </View> }
          sliderWidth={ ViewportWidth }
          itemWidth={ ViewportWidth - 95 }
          windowSize={ 1 }
          inactiveSlideScale={1}
          inactiveSlideOpacity={1}
          useScrollView={ true }
          onSnapToItem={(index) => {
            // Get more clients
          }}
          layout={'default'}
          layoutCardOffset={100}
        />
      </View>
    );
  }
}

const styles = StyleSheet.create ({
  calIcon: {
    backgroundColor: '#21e7b6', 
    width: 30, 
    height: 30, 
    borderRadius: 10, 
    justifyContent: 'center', 
    alignItems: 'center', 
    position: 'absolute', 
    right: 15
  },
  tirePicker: {
    flexDirection: 'row',
  },
  tirePickerDropdown: {
    flex: 1, 
    height: 60, 
    alignItems: 'center', 
    backgroundColor: 'rgba(97, 104, 105, 0.25)', 
    margin: 10, 
    borderRadius: 15
  }
});