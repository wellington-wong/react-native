import React from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  Text,
  Platform,
  View,
  Dimensions,
  Keyboard,
  FlatList,
  Animated,
} from 'react-native';
import { FontAwesome, FontAwesomeRegular, FontAwesomeSolid } from '../../components/FontAwesome';
import { TextField } from 'react-native-material-textfield';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import RadioForm from 'react-native-simple-radio-button';
import moment from 'moment';
import { Dropdown } from 'react-native-material-dropdown';
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { Button } from 'native-base';
import { Ionicons } from '@expo/vector-icons';
import RNPickerSelect from 'react-native-picker-select';
//import RNPickerSelectCustom from '../../node_modules_custom/react-native-picker-select';
import { 
  AcuminProCondensed, 
  AcuminProCondensedBold,
  AcuminProCondensedLight,
  AcuminProCondensedSemiBold,
  AcuminProCondensedBlack
} from '../../components/StyledText';

const ios = Platform.OS == 'ios' ;
const HIT_SLOP = { top: 10, left: 10, right: 10, bottom: 10 };
const { width: ViewportWidth, height: ViewportHeight } = Dimensions.get('window');

export class InputField extends React.Component {
  constructor (props){ 
    super (props); 
    this.state = {
      borderColor: 'transparent'
    };
  }

  componentDidMount = () => {
    if (this.fieldRef.value()) {
      this.setState({ borderColor: '#21e7b6' })
    }
  }

  render () {
    const { baseColor, characterRestriction, disabled, focus, fontSize, KeyboardDis, error, keyboardType, nxtFocus, 
      labelSpacing, labelOffset, onBlur, onChangeText, placeholder, stPrPckr, style, style2, value } = this.props;
    const { borderColor } = this.state;
    return (        
      <TextField
        label={ placeholder }
        keyboardType={ keyboardType ? keyboardType : 'default' }
        returnKeyType={ keyboardType ? 'done' : 'default' }
        //formatText={this.formatText}
        onSubmitEditing={this.onSubmit}
        ref={ ref => this.fieldRef = ref }
        tintColor={ 'rgba(255, 255, 255, 0.7)' }
        baseColor={ baseColor?baseColor:'rgba(255, 255, 255, 0.7)' }
        value={ value }
        lineWidth={ 0 }
        activeLineWidth={ 0 }
        textColor={ 'rgba(255, 255, 255, 0.7)' }
        inputContainerPadding={ 50 }
        containerStyle={{ width: '100%' }}
        inputContainerStyle={{
          borderRadius: 15,
          backgroundColor: 'rgba(97, 104, 105, 0.25)',
          paddingLeft: 15,
          paddingTop: 5,
          margin: 5,
          borderWidth: 2,
          borderColor: borderColor,
          height: 50,
          marginTop: 0,
          ...style
        }}
        style={{
          fontFamily: 'acumin-pro-condensed-semi-bold',
          top: -2.5,
          letterSpacing: 2,
          ...style2
        }}
        labelTextStyle={{
          fontFamily: 'acumin-pro-condensed-semi-bold',
          letterSpacing: labelSpacing?labelSpacing:2,
          color: '#000'
        }}
        fontSize={ fontSize }
        renderLeftAccessory={ this.props.renderLeftAccessory }
        renderRightAccessory={ this.props.renderRightAccessory }
        characterRestriction={ characterRestriction ? characterRestriction : 0 }
        error={ error ? '     ' + error : '' }
        errorColor={ '#fff' }
        onBlur={ () => this.fieldRef.value() ?null:this.setState({ borderColor: 'transparent' }) }
        onFocus={ () => this.setState({ borderColor: '#21e7b6' }, () => { KeyboardDis?Keyboard.dismiss():null;stPrPckr?stPrPckr():null; focus?focus():null }) }
        onSubmitEditing={ () => nxtFocus?nxtFocus():null }
        contentInset={{
        }}
        labelOffset={ labelOffset }
        disabled={ disabled?disabled:false }
        disabledLineType={ 'none' }
        onChangeText={ onChangeText }
      />
    );
  }
 
  onSubmit = () => {
    let { current: field } = this.fieldRef; 
    //console.log(field);
  };
 
  formatText = (text) => {
    return text.replace(/[^+\d]/g, '');
  };

  _applyBor = b => {
    this.setState({ borderColor: b?'#21e7b6':'transparent' })
  }

}
export class TextAreaField extends React.Component {
  constructor (props){ 
    super (props); 
    this.state = {
      borderColor: 'transparent'
    };
  }

  componentDidMount = () => {
    if (this.fieldRef.value()) {
      this.setState({ borderColor: '#21e7b6' })
    }
  }

  render () {
    const { baseColor, characterRestriction, KeyboardDis, error, fontSize, height, keyboardType, labelOffset, nxtFocus, 
      labelTextStyle, labelSpacing, onBlur, onFocus, placeholder, renderLeftAccessory, returnKeyType, stPrPckr, style, style2, value } = this.props;
    const { borderColor } = this.state;

    return (        
      <TextField
        label={ placeholder }
        keyboardType={ keyboardType ? keyboardType : 'default' }
        returnKeyType={ keyboardType ? 'done' : 'default' }
        //formatText={this.formatText}
        onSubmitEditing={this.onSubmit}
        ref={ ref => this.fieldRef = ref }
        tintColor={ 'rgba(255, 255, 255, 0.7)' }
        baseColor={ baseColor?baseColor:'rgba(255, 255, 255, 0.7)' }
        value={ value }
        lineWidth={ 0 }
        activeLineWidth={ 0 }
        textColor={ 'rgba(255, 255, 255, 0.7)' }
        inputContainerPadding={ 50 }
        containerStyle={{ width: '100%' }}
        inputContainerStyle={{
          borderRadius: 15,
          backgroundColor: 'rgba(97, 104, 105, 0.25)',
          paddingLeft: 15,
          margin: 5,
          borderWidth: 2,
          borderColor: borderColor,
          marginTop: 0,
          paddingBottom: 40,
          paddingTop: 20,
          paddingRight: 10,
          ...style
        }}
        style={{
          fontFamily: 'acumin-pro-condensed-semi-bold',
          top: 0,
          letterSpacing: 2,
          ...style2
        }}
        labelTextStyle={{
          fontFamily: 'acumin-pro-condensed-semi-bold',
          letterSpacing: labelSpacing?labelSpacing:2,
          ...labelTextStyle
        }}
        fontSize={ fontSize }
        renderLeftAccessory={ this.props.renderLeftAccessory }
        characterRestriction={ characterRestriction ? characterRestriction : 0 }
        error={ error ? '     ' + error : '' }
        errorColor={ '#fff' }
        onBlur={ () => this.fieldRef.value() ?null:this.setState({ borderColor: 'transparent' }) }
        onFocus={ () => this.setState({ borderColor: '#21e7b6' }, () => { KeyboardDis?Keyboard.dismiss():null;stPrPckr?stPrPckr():null }) }
        onSubmitEditing={ () => nxtFocus?nxtFocus():null }
        contentInset={{
          input: 40
        }}
        labelOffset={{
          y0: -30,
          y1: -20,
          ...labelOffset
        }}
        multiline={ true }
        height={ height }
        onFocus={ onFocus }
        onBlur={ onBlur }
      />
    );
  }
 
  onSubmit = () => {
    let { current: field } = this.fieldRef; 
    //console.log(field);
  };
 
  formatText = (text) => {
    return text.replace(/[^+\d]/g, '');
  };

  _applyBor = b => {
    this.setState({ borderColor: b?'#21e7b6':'transparent' })
  }

}

export class GoogleAutocomplete extends React.Component {
  constructor (props){ super (props); }

  render () {
    const { nxtFocus } = this.props;
    return (      
      <GooglePlacesAutocomplete
        placeholder='Enter Location'
        minLength={2}
        autoFocus={false}
        ref={ ref => this.fieldRef = ref }
        returnKeyType={'default'}
        fetchDetails={true}
        listViewDisplayed={ false }
        onPress={ (data, details) => this.props.autofill(data, details) }
        street={ this.props.street }
        styles={{
          textInputContainer: {
            backgroundColor: 'rgba(0,0,0,0)',
            borderTopWidth: 0,
            borderBottomWidth: 0
          },
          textInput: {
            marginLeft: 0,
            marginRight: 0,
            marginTop: 0,
            height: 45,
            color: '#fff',
            fontSize: 16,
            fontFamily: 'acumin-pro-condensed-semi-bold'
          },
          description: {
            color: '#000',
            fontFamily: 'acumin-pro-condensed-semi-bold'
          },
          poweredContainer: {
            display: 'none'
          },
          listView: {
            backgroundColor: '#21e7b6',
            borderRadius: 20,
            marginLeft: 5,
            marginRight: 5,
            marginTop: 70,
            position: 'absolute'
          }
        }}
        currentLocation={false}
        query={{
          // available options: https://developers.google.com/places/web-service/autocomplete
          key: 'AIzaSyCGv4zR9A2lTbR3cfANXrnQuWTKGU9TNkE',
          language: 'en', // language of the results
          //types: '(cities)' // default: 'geocode'
          components: 'country:us'
        }}
        nxtFocus={ nxtFocus }
      />
    );
  }
 
  onSubmit = () => {
    let { current: field } = this.fieldRef;
 
    //console.log(field.value());
  };
 
  formatText = (text) => {
    return text.replace(/[^+\d]/g, '');
  };

}

export class StepsLabel extends React.Component {
  constructor (props){ super (props); }

  render (){
    const { text, icon, action } = this.props;
	  
    return (    
      <View style={{ marginBottom: ios?5:15 }} { ...this.props }>
        <View style={{ backgroundColor: '#fff', width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', position: 'absolute', top: ios?-14:-1 }}>
          <AcuminProCondensedSemiBold style={{ fontSize: 30, marginTop: ios?7:0 }}>{ this.props.number }</AcuminProCondensedSemiBold>
        </View>
        <View style={{ marginLeft: 60, top: ios?0:10 }}>
          <AcuminProCondensedSemiBold style={{ fontSize: 16, letterSpacing: 2, color: '#fff' }}>{ this.props.text }</AcuminProCondensedSemiBold>
        </View>
        <View style={{ alignSelf: 'center', justifyContent: 'center', width: ios?'30%':'20%', position: 'absolute', right: 0, top: ios?0:15 }}>
          <View style={{ alignSelf: 'flex-start', height: 1, width: '100%', top: 6, backgroundColor: 'rgba(33, 231, 182, 0.26)' }}></View>
          <View style={{ alignSelf: 'flex-end', height: 12.5, width: 12.5, borderRadius: 7, backgroundColor: '#fedb1b' }}></View>
        </View>
      </View> 
    );
  }

}

export class StepsLabel2 extends React.Component {
  constructor (props){ super (props); }

  render (){
    const { bgColor, lineBgStyle, lineStyle, lineStyleWrap, numStyle, textStyle, circleStyle, shwNum } = this.props;
	  
    return (    
      <View style={{ marginBottom: ios?5:15 }}>
        {/*{!!shwNum && <View style={{ backgroundColor: '#fff', width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', position: 'absolute', top: ios?-14:-1 }}>
          <AcuminProCondensedSemiBold style={{ fontSize: 30, marginTop: ios?7:0 }}>{ this.props.number }</AcuminProCondensedSemiBold>
        </View>}
        <View style={{ alignSelf: 'center', justifyContent: 'center', width: ios?'30%':'20%', position: 'absolute', right: 0, top: ios?0:15, ...lineStyleWrap }}>
          <View style={{ alignSelf: 'flex-start', height: 1, left:'-10%', width: '110%', top: 6, backgroundColor: 'rgba(33, 231, 182, 0.26)', ...lineStyle }}></View>
          <View style={{ alignSelf: 'flex-end', height: 11, width: 11, borderRadius: 7, backgroundColor: '#fedb1b', ...circleStyle }}></View>
        </View> 
        <View style={{ backgroundColor: bgColor?bgColor:'#18191a', flex: 1, left: -100, position: 'absolute', width: '100%', height: 20, ...lineBgStyle  }} />
        <View style={{ backgroundColor: '#fff', width: 37.5, height: 37.5, borderRadius: 20, justifyContent: 'center', alignItems: 'center', position: 'absolute', top: ios?-14:-1, ...numStyle }}>
          <AcuminProCondensedSemiBold style={{ fontSize: 28, marginTop: ios?7:0 }}>{ this.props.number }</AcuminProCondensedSemiBold>
        </View>
        <View style={{ marginLeft: 60, top: ios?0:10, flexDirection: 'row', ...textStyle }}>
          <AcuminProCondensedSemiBold style={{ fontSize: 18, letterSpacing: 2, color: '#fff' }}>{ this.props.text1 }</AcuminProCondensedSemiBold>
          <AcuminProCondensedSemiBold style={{ fontSize: 16, letterSpacing: 2, color: '#9b9b9b'  }}> { this.props.text2 }</AcuminProCondensedSemiBold>
        </View>*/}
      </View> 
    );
  }

}

export class RadioBtn extends React.Component {
  constructor (props){ super (props); }

  render () {
    const { initial, radioProps, selected } = this.props
    return (        
      <RadioForm
        radio_props={radioProps}
        formHorizontal={true}
        animation={true}
        buttonSize={20}
        selectedButtonColor={"#20e1b1"}
        labelHorizontal={true}
        labelStyle={{
          fontSize: 15, 
          color: '#fff',
          fontFamily: 'acumin-pro-condensed-semi-bold',
          letterSpacing: 2,
          marginLeft: -2,
          marginRight: 10,
          marginTop: ios?3:0
        }}
        initial={ (typeof initial!='undefined')?initial:1 }
        labelWrapStyle={{ }}
        onPress={ i => this.props.toggle(i) }
        wrapStyle={{ color: '#fff' }}
        buttonColor={ '#20e1b1' }
      >{/*
        radioProps.map((obj, i) => (
          <RadioButton labelHorizontal={true} key={i}>
            <RadioButtonInput
              obj={obj}
              index={i}
              isSelected={ radioProps[i].checked }
              onPress={ (i) => this.props.toggle(i) }
              buttonSize={20}
              buttonStyle={{ backgroundColor: '#777', borderWidth: 0 }}
              buttonColor={"#fff"}
              buttonWrapStyle={{marginLeft: 10}}                
            />
            <RadioButtonLabel
              obj={obj}
              index={i}
              labelHorizontal={true}
              onPress={() => {}}
              labelStyle={{
                fontSize: 15, 
                color: '#fff',
                fontFamily: 'acumin-pro-condensed-semi-bold',
                letterSpacing: 2,
                marginLeft: -2,
                marginTop: ios?3:0
              }}
              labelWrapStyle={{}}
            />
          </RadioButton>
        ))
            */}  
      </RadioForm>
    );
  }
}

export class DatePckr extends React.Component {
  constructor (props){ 
    super (props); 
    this.state = {
      dateStr: moment().format("MM/DD/YYYY"),
      showPcker: false
    };
  }


  render () {
    const { chosenDate } = this.props;
    const { dateStr, showPcker } = this.state;
    const dateFormat = "MM/DD/YYYY"
    
    return (
      <TouchableOpacity onPress={ ()=>this.setState({ showPcker: true }) } style={{ justifyContent: 'center', backgroundColor: 'rgba(97, 104, 105, 0.25)', borderRadius: 15, height: 70, borderWidth: 1, borderColor: '#21e7b6' }}>
        <View style={ styles.calIcon }>
          <FontAwesomeRegular style={{ color: '#000' }} name={'calendar'} size={20}></FontAwesomeRegular>
        </View>
        <View style={{ width: ViewportWidth - 75, height: 100, justifyContent: 'center' }}>    
            <View style={{ position: 'absolute', justifyContent: 'center', alignItems: 'center', height: '100%', width: '100%', justifyContent: 'center' }}>
              <AcuminProCondensed style={{ color: '#6fedce', paddingTop: ios?10:0, fontFamily: 'acumin-pro-condensed-light', fontSize: 32.5, letterSpacing: 1 }}>{ dateStr }</AcuminProCondensed>
            </View>
            {/*!!showPcker&&<DateTimePicker
              value={ moment(this.state.dateStr, 'MM/DD/YYYY').toDate() }
              mode={ 'date' }
              onChange={ this._dateChange }
              style={{ width: '100%' }}
            />*/}
            <DateTimePickerModal
              isVisible={ showPcker }
              date={ moment(this.state.dateStr, 'MM/DD/YYYY').toDate() }
              mode={ "date" }
              onConfirm={ this._dateChange }
              onCancel={ ()=>this.setState({ showPcker: false }) }
            />
          </View>
      </TouchableOpacity>
    );
  }

  _dateChange =(event, date) => {
    const dateFormat = "MM/DD/YYYY"
    let selDate = moment(event).format(dateFormat)
    
    this.setState({ dateStr: selDate, showPcker: false },()=>this.props.updateDate(selDate))
  }
}

export class TirePicker extends React.Component {
  constructor(props) {
    super(props); 
    this.state = {
      modelSel: 0,
      filteredSizes: []
    };
  }

  render () {
    const { id, index, sizePicked, tireModels, tirePicked, tireSizes, values } = this.props
    const { modelSel, filteredSizes } = this.state
    let model = tireModels.filter(({id}) => id == values[0])
    let size = tireSizes.filter(({id}) => id == values[1])

    return (
      <View style={[ styles.tirePicker, { justifyContent: 'center' } ]}>
        <View style={[ styles.tirePickerDropdown, { marginLeft: 20 } ]}>
          <Dropdown
            value={ model[0] ? model[0].value : '' }
            label={ 'TIRE #' + index }
            data={ tireModels }
            baseColor={ '#fff' }
            containerStyle={{ width: '80%', marginTop: -12.5, height: 50 }}
            pickerStyle={{ marginLeft: 20, marginTop: 100, borderRadius: 15, padding: 10, paddingLeft: 0, backgroundColor: '#21e7b6' }}
            onChangeText={ (itm, i, data) => { 
              tirePicked(data[i].id); 
              this.setState({ filteredSizes: tireSizes.filter(({model_id}) => data[i].id == model_id) })
            }}
            inputContainerStyle={{ borderBottomWidth: 0 }}
            shadeOpacity={1}
            dropdownMargins={{ min: 21, max: 50 }}
            dropdownOffset={{ top:30, left: -20 }}
            rippleInsets={{ top: 25, bottom: 0 }}
            rippleCentered={ true }
            itemTextStyle={{ fontFamily: 'acumin-pro-condensed-semi-bold', letterSpacing: 2 }}
            itemCount={ 5 }
            textColor={ '#fff' }
            selectedItemColor={ '#000' }
            itemColor={ '#000' }
            style={{ fontFamily: 'acumin-pro-condensed-semi-bold', letterSpacing: 2 }}
            labelTextStyle={{ fontFamily: 'acumin-pro-condensed-semi-bold', letterSpacing: 2, paddingTop: 2 }}
            renderAccessory={ d => <FontAwesomeSolid style={{ color: '#fff' }} name={'caret-down'} size={16}></FontAwesomeSolid> }
          />
        </View>
        <View style={[ styles.tirePickerDropdown, { marginRight: 20 } ]}>
          <Dropdown
            value={ size[0] ? size[0].value : '' }
            label={ 'SIZE' }
            data={ filteredSizes }
            baseColor={ '#fff' }
            containerStyle={{ width: '80%', marginTop: -12.5, height: 50 }}
            pickerStyle={{ marginLeft: 20, marginTop: 100, borderRadius: 15, padding: 10, paddingLeft: 0, backgroundColor: '#21e7b6' }}
            onChangeText={ (itm, i, data) => sizePicked(data[i].id) }
            inputContainerStyle={{ borderBottomWidth: 0 }}
            shadeOpacity={1}
            dropdownMargins={{ min: 21, max: 15 }}
            dropdownOffset={{ top: 30, left: -20 }}
            rippleInsets={{ top: 25, bottom: 0 }}
            rippleCentered={ true }
            itemTextStyle={{ fontFamily: 'acumin-pro-condensed-semi-bold', letterSpacing: 2 }}
            itemCount={ 5 }
            textColor={ '#fff' }
            selectedItemColor={ '#000' }
            itemColor={ '#000' }
            style={{ fontFamily: 'acumin-pro-condensed-semi-bold', letterSpacing: 2 }}
            labelTextStyle={{ fontFamily: 'acumin-pro-condensed-semi-bold', letterSpacing: 2, paddingTop: 2 }}
            renderAccessory={ d => <FontAwesomeSolid style={{ color: '#fff' }} name={'caret-down'} size={16}></FontAwesomeSolid> }
          />
        </View>
      </View>
    );
  }
}

export class TirePicker2 extends React.Component {
  constructor(props) {
    super(props); 
    this.state = {
      showAndPckr: false,
      tireSizesFil: [],
      model: {}
    };
  }

  render () {
    const { andPckr, borderColor, btnStyle, index, labelCol, pckrClr, pckrLabels, pckrLabelsStyle, showBorder, ionSize,
      showClr, showPicker, style, tireModels, tireSizes, touchableStyle  } = this.props

    return (
      <View style={[{ flexDirection: 'row' }, style ]}>
        <Button onPress={ ev => (/*ios?*/showPicker({ type: 'tire', index, shown: true })/*:this._androidPckr()*/) } style={{ borderRadius: 15, padding: 15, backgroundColor: 'rgba(97, 104, 105, 0.25)', width: '90%', height: 65, borderWidth: (showClr&&showBorder)?1:0, borderColor: borderColor?borderColor:'#21e7b6', ...btnStyle }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <AcuminProCondensedSemiBold style={{ color: labelCol?labelCol:'#fff', paddingTop: ios?5:0, letterSpacing: 2, fontSize: 16, ...pckrLabelsStyle }}>
              { pckrLabels.tm }
              <AcuminProCondensedSemiBold style={{ fontSize: 14, color: '#fedb1b' }}>{ pckrLabels.sm && "\n" + pckrLabels.sm }</AcuminProCondensedSemiBold>
            </AcuminProCondensedSemiBold>
            <TouchableOpacity style={{ marginLeft: 20, ...touchableStyle }} onPress={ ev => showClr?pckrClr():(/*ios?*/showPicker({ type: 'tire', index, shown: true })/*:this._androidPckr()*/) }>
              <Ionicons name={ showClr?'ios-close-circle':'ios-arrow-forward' } size={ ionSize?ionSize:(showClr?30:20) } color="#fff"  style={{ textAlign: 'center', padding: 0 }} />
            </TouchableOpacity>
          </View>
        </Button>
        {/*<ModalSelector
          ref={r=>this.androidPckrM=r}
          data={ tireModels }
          keyExtractor= {item => item.id}
          labelExtractor= {item => item.value}
          onChange={ model => this.setState({ 
            showAndPckr: false,
            tireSizesFil: tireSizes.filter(s=>s.model_id==model.id),
            model
          }, () => { 
            this.androidPckrS.open();
          })}
          onModalClose={ () => this.setState({ showAndPckr: false }) }
          style={{ position: 'absolute', opacity: 0, zIndex: -9999 }}
        />
        <ModalSelector
          ref={r=>this.androidPckrS=r}
          data={ tireSizesFil }
          keyExtractor= {item => item.id}
          labelExtractor= {item => item.value}
          onChange={ size => this.setState({ showAndPckr: false }, () => { this.androidPckrS.close(); andPckr({ model, size, index }) })}
          onModalClose={ () => this.setState({ showAndPckr: false }) }
          style={{ position: 'absolute', opacity: 0, zIndex: -9999 }}
        />*/}
      </View>
      /*<View style={{ flexDirection: 'row' }}>
        <Button onPress={ ev => showPicker({ type: 'tire', index, shown: true }) } style={{ borderRadius: 15, padding: 15, backgroundColor: 'rgba(97, 104, 105, 0.25)', width: '42.5%', marginRight: '5%', height: 50 }}>
          <AcuminProCondensedSemiBold style={{ color: '#fff', paddingTop: ios?5:0, letterSpacing: 2, fontSize: 16 }}>{ pckrLabels.tm }</AcuminProCondensedSemiBold>
          <FontAwesomeSolid style={{ color: '#fff' }} name={'arrow-right'} size={16}></FontAwesomeSolid>
        </Button>
        <Button onPress={ ev => {} } style={{ borderRadius: 15, padding: 15, backgroundColor: 'rgba(97, 104, 105, 0.25)', width: '42.5%', height: 50 }}>
          <AcuminProCondensedSemiBold style={{ color: '#fff', paddingTop: ios?5:0, letterSpacing: 2, fontSize: 16 }}>{ pckrLabels.sm }</AcuminProCondensedSemiBold>
          <FontAwesomeSolid style={{ color: '#fff' }} name={'caret-down'} size={16}></FontAwesomeSolid>
        </Button>
      </View>*/
    );
  }

  _androidPckr = () => {
    this.setState({
      showAndPckr: true
    }, this.androidPckrM.open)
  }
}

export class TirePicker2a extends React.Component {
  constructor(props) {
    super(props); 
    this.state = {
      showAndPckr: false,
      tireSizesFil: [],
      model: {}
    };
  }

  render () {
    const { andPckr, borderColor, btnStyle, index, labelCol, pckrClr, pckrLabels, pckrLabelsStyle, showBorder, ionSize,
      showClr, showPicker, style, tireModels, tireSizes, touchableStyle  } = this.props
    const { model, showAndPckr, tireSizesFil } = this.state

    return (
      <View style={[{ flexDirection: 'row' }, style ]}>
        <Button onPress={ ev => (/*ios?*/showPicker({ type: 'tire', index, shown: true })/*:this._androidPckr()*/) } style={{ borderRadius: 15, padding: 15, backgroundColor: 'rgba(97, 104, 105, 0.25)', width: '90%', height: 65, borderWidth: (showClr&&showBorder)?1:0, borderColor: borderColor?borderColor:'#21e7b6', ...btnStyle }}>
          <View style={{ alignItems: 'center', justifyContent: 'center', height: '100%', paddingTop: ios?0:0 }}>
            <View style={{ borderRightWidth: 0.5, borderRightColor: '#838585', width: 1, height: '70%', position: 'absolute', left: 30 }}></View>
            <FontAwesomeSolid style={{ color: '#fff', fontSize: 18 }} name="search" />
          </View>
          <AcuminProCondensedSemiBold style={{ color: labelCol?labelCol:'#fedb1b', paddingTop: ios?5:0, letterSpacing: 2, fontSize: 16, ...pckrLabelsStyle, width: '75%' }}>
            { pckrLabels.tm }
          </AcuminProCondensedSemiBold>
          <TouchableOpacity style={{ padding: 10, ...touchableStyle }} onPress={ ev => showClr?pckrClr():(/*ios?*/showPicker({ type: 'tire', index, shown: true })/*:this._androidPckr()*/) }>
            <Ionicons name={ showClr?'ios-close-circle':'ios-arrow-forward' } size={ ionSize?ionSize:(showClr?30:20) } color="#fff"  style={{ textAlign: 'center', padding: 0 }} />
          </TouchableOpacity>
        </Button>
      </View>
    );
  }

  _androidPckr = () => {
    this.setState({
      showAndPckr: true
    }, this.androidPckrM.open)
  }
}

export class TirePicker3 extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      tire: { model: null, size: null },
      selData: [],
      focusM: { borderBottomColor: '#fedb1b', borderBottomWidth: 2 },
      focusS: {},
      checked: { model: null, size: null },
      listFade: new Animated.Value(0),
      modFad: new Animated.Value(1),
      sizFad: new Animated.Value(0)
    };
  }

  componentDidMount = () => this.setState({ checked: this.props.selected })

  render () {
    const { closeTSel, tireModels } = this.props
    const { checked, focusM, focusS, listFade, modFad, selData, sizFad } = this.state
    
    return (      
      <View style={{ backgroundColor: '#fff', width: '100%', height: '92%', top: '8%', borderTopLeftRadius: 15, borderTopRightRadius: 15 }}>
        <View style={{ width: '60%', alignSelf: 'center', flexDirection: 'row', marginTop: 30 }}>
          <View style={{ width: '50%', borderRightColor: '#d2d2d2', borderRightWidth: 1, height: 35 }}>
            <TouchableOpacity onPress={ ()=>this.setState({ selData: [], focusM: { borderBottomColor: '#fedb1b', borderBottomWidth: 2 }, focusS: {}, tire: { model: null, size: null } }, ()=>{this._togLab(1, 0);this._togFad(0, true);this._togFad(1)})} hitSlop={ { top: 20, left: 20, right: 20, bottom: 20 } }>
              <View style={[ { position: 'absolute', alignSelf: 'center', marginTop: 7.5 } ]}>
                <AcuminProCondensedSemiBold style={{ fontSize: 18, color: Object.keys(focusM).length?'#000':'#a7a7a8' }}>MODEL</AcuminProCondensedSemiBold>
                <Animated.View style={{ backgroundColor: '#fedb1b', width: '100%', height: 2, opacity: modFad }} />
              </View>
            </TouchableOpacity>
          </View>
          <View style={{ width: '50%', borderRightColor: '#d2d2d2', height: 35 }}>
            <View style={[ { position: 'absolute', alignSelf: 'center', marginTop: 7.5 } ]}>
              <AcuminProCondensedSemiBold style={{ fontSize: 18, color: Object.keys(focusS).length?'#000':'#a7a7a8' }}>SIZE</AcuminProCondensedSemiBold>
              <Animated.View style={{ backgroundColor: '#fedb1b', width: '100%', height: 2, opacity: sizFad }} />
            </View>
          </View>
        </View>
        <View style={{ width: '80%', alignSelf: 'center', marginTop: 20 }}>
          <View style={{ width: '70%', flexDirection: 'row' }}>
            <TextField
              label={ <Text style={{ lineHeight: 20 }}><FontAwesome style={{ color: '#89898d' }} name={'search'} size={15}></FontAwesome> <Text style={{ fontSize: 18 }}>Search</Text></Text> }
              ref={ ref => this.tireSearch = ref }
              tintColor={ '#89898d' }
              baseColor={ '#89898d' }
              lineWidth={ 0 }
              activeLineWidth={ 0 }
              textColor={ '#000' }
              containerStyle={{ width: '100%' }}
              inputContainerStyle={{
                borderRadius: 15,
                backgroundColor: '#eaeaed',
                paddingLeft: 20,
                paddingTop: 5,
                margin: 5,
                height: 50,
                marginTop: 0
              }}
              style={[{ fontFamily: 'acumin-pro-condensed-semi-bold', top: -2.5, letterSpacing: 2 }]}
              labelTextStyle={{  }}
              contentInset={{ label: 2.5, input: -10 }}
              onChangeText={ this._processQuery }
            />
            <TouchableOpacity onPress={ closeTSel }>
              <Text style={{ color: '#236cf6', padding: 15, fontSize: 18 }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Animated.View style={{ width: '75%', alignSelf: 'center', marginTop: 0, marginBottom: 100, opacity: listFade, paddingBottom: 85 }}>              
          <FlatList
            data={ selData.length?selData:(this.state.tire.model?selData:tireModels) }            
            renderItem={({item, index}) => <View style={{ fontSize: 17, borderTopColor: '#d6d6d7', borderTopWidth: 1 }}>
                <TouchableOpacity style={{ paddingTop: 7.5, paddingBottom: 7.5, flexDirection: 'row', alignItems: 'center' }} onPress={ () => this._tirSel({ [this.state.tire.model?'size':'model']: item }) }>
                  <AcuminProCondensed style={{ width: '80%', paddingTop: ios?8:0, paddingBottom: ios?5:0 }}>{ item.value }</AcuminProCondensed>
                  <FontAwesome style={{ width: '20%', textAlign: 'right', display: (selData.length && this.state.tire.model)?(checked.size==item.id?'flex':'none'):(checked.model==item.id?'flex':'none') }} name={'check'} />
                </TouchableOpacity>
              </View>}
            style={{ marginBottom: 80 }}
            indicatorStyle='white'
            keyExtractor={ (item, i)=>i }
            onLayout={ ()=>this._togFad(1) }
          />
        </Animated.View>
      </View>
    );
  }

  _tirSel = obj => {
    const { index, tireSizes, tSelDon } = this.props
    const { selData, checked } = this.state
    this.tireSearch.setValue('')
    
    if (selData.length && this.state.tire.model) {
      this.setState({ checked: { ...checked, size: obj.size.id }})
      setTimeout(()=>{
        this.setState({ 
          tire: { ...this.state.tire, ...obj, index },
          checked: { ...checked, size: obj.size.id }
        }, ()=>tSelDon(this.state.tire))        
      }, 500)
    } else {
      this.setState({ checked: { ...checked, model: obj.model.id } })
      this.props.isLoading(true)
      setTimeout(()=>{
        this.setState({ 
          tire: { ...this.state.tire, ...obj }, 
          selData: tireSizes.filter(s=>s.model_id==obj.model.id&&s.map_price!='0.00')
        })
        this._togFad(0, true)
        this._togFad(1)
        this._togLab(0, 1)
      }, 500)
    }
  }

  _processQuery = async(q) => {
    const { tireModels, tireSizes } = this.props
    if (!q) {
      if (this.state.tire.model) return this.setState({ selData: tireSizes.filter(s=>s.model_id==this.state.tire.model.id) })
      else return this.setState({ selData: [] })
    }
    const selDataCpy = this.state.tire.model?tireSizes.filter(s=>s.model_id==this.state.tire.model.id):this.state.selData

    let results = [];    
    let objects = this.state.tire.model ? selDataCpy : tireModels;    
    let toSearch = q.toLowerCase();    
    this.setState({ 
      selData: []
    }, () => {
      for(var i=0; i<objects.length; i++) {
        Object.values(objects[i]).map(obj => {
          if(obj.toLowerCase().indexOf(toSearch)!=-1) {
            results.push(objects[i]);
          }
        })
      }
      this.setState({ 
        selData: [ ...new Set(results) ]
      })
    })  
  }

  _togFad = (val, noAnim) => {
    Animated.timing(this.state.listFade, {
      toValue: val,
      duration: noAnim?0:500,
      useNativeDriver: false
    }).start()
  }

  _togLab = (mVal, sVal) => {
    Animated.parallel([
      Animated.timing(this.state.modFad, {
        toValue: mVal,
        duration: 500,
        useNativeDriver: false
      }),
      Animated.timing(this.state.sizFad, {
        toValue: sVal,
        duration: 500,
        useNativeDriver: false
      }),
    ]).start(()=>this.setState({ 
      focusS: sVal?{ borderBottomColor: '#fedb1b', borderBottomWidth: 2 }:{}, 
      focusM: mVal?{ borderBottomColor: '#fedb1b', borderBottomWidth: 2 }:{} 
    }, this.props.isLoading(false)))
  }
}

export class TirePicker4 extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      tire: { model: null, size: null },
      selData: [],
      focusM: { borderBottomColor: '#fedb1b', borderBottomWidth: 2 },
      focusS: {},
      checked: { model: null, size: null },
      listFade: new Animated.Value(0),
      modFad: new Animated.Value(1),
      sizFad: new Animated.Value(0),
      posPck: false,
      pos: 0
    };
  }

  componentDidMount = () => this.setState({ checked: this.props.selected })

  render () {
    const { closeTSel, tireModels } = this.props
    const { checked, focusM, focusS, listFade, modFad, posPck, selData, sizFad } = this.state
    
    return (      
      <View style={{ backgroundColor: '#fff', width: '100%', height: '92%', top: '8%', borderTopLeftRadius: 15, borderTopRightRadius: 15 }}>
        <View style={{ width: '60%', alignSelf: 'center', flexDirection: 'row', marginTop: 30 }}>
          <View style={{ width: '50%', borderRightColor: '#d2d2d2', borderRightWidth: 1, height: 35 }}>
            <TouchableOpacity onPress={ ()=>{}/*this.setState({ selData: [], focusM: { borderBottomColor: '#fedb1b', borderBottomWidth: 2 }, focusS: {}, tire: { model: null, size: null } }, ()=>{this._togLab(1, 0);this._togFad(0, true);this._togFad(1)})*/} hitSlop={ { top: 20, left: 20, right: 20, bottom: 20 } }>
              <View style={[ { position: 'absolute', alignSelf: 'center', marginTop: 7.5 } ]}>
                <AcuminProCondensedSemiBold style={{ fontSize: 18, color: Object.keys(focusM).length?'#000':'#a7a7a8' }}>MODEL</AcuminProCondensedSemiBold>
                <Animated.View style={{ backgroundColor: '#fedb1b', width: '100%', height: 2, opacity: modFad }} />
              </View>
            </TouchableOpacity>
          </View>
          <View style={{ width: '50%', borderRightColor: '#d2d2d2', height: 35 }}>
            <View style={[ { position: 'absolute', alignSelf: 'center', marginTop: 7.5 } ]}>
              <AcuminProCondensedSemiBold style={{ fontSize: 18, color: Object.keys(focusS).length?'#000':'#a7a7a8' }}>SIZE</AcuminProCondensedSemiBold>
              <Animated.View style={{ backgroundColor: '#fedb1b', width: '100%', height: 2, opacity: sizFad }} />
            </View>
          </View>
        </View>
        <View style={{ width: '80%', alignSelf: 'center', marginTop: 20 }}>
          <View style={{ width: '70%', flexDirection: 'row' }}>
            <TextField
              label={ <Text style={{ lineHeight: 20 }}><FontAwesome style={{ color: '#89898d' }} name={'search'} size={15}></FontAwesome> <Text style={{ fontSize: 18 }}>Search</Text></Text> }
              ref={ ref => this.tireSearch = ref }
              tintColor={ '#89898d' }
              baseColor={ '#89898d' }
              lineWidth={ 0 }
              activeLineWidth={ 0 }
              textColor={ '#000' }
              containerStyle={{ width: '100%' }}
              inputContainerStyle={{
                borderRadius: 15,
                backgroundColor: '#eaeaed',
                paddingLeft: 20,
                paddingTop: 5,
                margin: 5,
                height: 50,
                marginTop: 0
              }}
              style={[{ fontFamily: 'acumin-pro-condensed-semi-bold', top: -2.5, letterSpacing: 2 }]}
              labelTextStyle={{ }}
              contentInset={{ label: 2.5, input: -10 }}
              onChangeText={ this._processQuery }
            />
            <TouchableOpacity onPress={ closeTSel }>
              <Text style={{ color: '#236cf6', padding: 15, fontSize: 18 }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Animated.View style={{ width: '75%', alignSelf: 'center', marginTop: 0, marginBottom: 100, opacity: listFade, paddingBottom: 85 }}>              
          <FlatList
            data={ selData.length?selData:(this.state.tire.model?selData:tireModels) }            
            renderItem={({item, index}) => <View style={{ fontSize: 17, borderTopColor: '#d6d6d7', borderTopWidth: 1 }}>
                <TouchableOpacity style={{ paddingTop: 7.5, paddingBottom: 7.5, flexDirection: 'row', alignItems: 'center' }} onPress={ () => !posPck?this._tirSel({ model: item }, posPck, item.id):this._tirSel(this.state.tire.model?{size:item}:item.tire, posPck, item.id) }>
                  <AcuminProCondensed style={{ width: '80%', paddingTop: ios?8:0, paddingBottom: ios?5:0 }}>{ item.value }</AcuminProCondensed>
                  <FontAwesome style={{ width: '20%', textAlign: 'right', display: (selData.length && this.state.tire.model)?(checked.size==item.id?'flex':'none'):(checked.model==item.id?(posPck?'none':'flex'):'none') }} name={'check'} />
                </TouchableOpacity>
              </View>}
            style={{ marginBottom: 80 }}
            indicatorStyle='white'
            keyExtractor={ (item, i)=>i }
            onLayout={ ()=>this._togFad(1) }
          />
        </Animated.View>
      </View>
    );
  }

  _tirSel = (obj, posPck, pos) => {
    const { index, tireSizes, tSelDon } = this.props
    const { selData, checked } = this.state
    this.tireSearch.setValue('')
    
    if (selData.length && this.state.tire.model && posPck) {
      this.setState({ checked: { ...checked, size: obj.size.id }})
      setTimeout(()=>{
        this.setState({ 
          tire: { ...this.state.tire, ...obj, index },
          checked: { ...checked, size: obj.size.id }
        }, ()=>tSelDon(this.state.tire))        
      }, 500)
    } else if (!posPck){
      this.props.isLoading(true)
      let posArr = []
      if (tireSizes.filter(s=>s.model_id==obj.model.id&&s.front==1).length) posArr.push({ id: 1, value: 'Front', tire: obj })
      posArr.push({ id: 0, value: 'Rear', tire: obj })
      setTimeout(()=>{
        this.setState({ 
          selData: posArr,
          posPck: true
        })
        this._togFad(0, true)
        this._togFad(1)
        this._togLab(0, 1)
      }, 500)
    } else {
      this.setState({ checked: { ...checked, model: obj.model.id } })
      this.props.isLoading(true)
      setTimeout(()=>{
        this.setState({ 
          tire: { ...this.state.tire, ...obj }, 
          selData: tireSizes.filter(s=>s.model_id==obj.model.id&&s.map_price!='0.00'&&s.front==pos),
          pos
        })
        this._togFad(0, true)
        this._togFad(1)
        this._togLab(0, 1)
      }, 500)
    }
  }

  _processQuery = async(q) => {
    const { tireModels, tireSizes } = this.props
    const { pos } = this.state
    if (!q) {
      if (this.state.tire.model) return this.setState({ selData: tireSizes.filter(s=>s.model_id==this.state.tire.model.id&&s.front==pos) })
      else return this.setState({ selData: [] })
    }
    const selDataCpy = this.state.tire.model?tireSizes.filter(s=>s.model_id==this.state.tire.model.id&&s.front==pos):this.state.selData

    let results = [];    
    let objects = this.state.tire.model ? selDataCpy : tireModels;    
    let toSearch = q.toLowerCase();    
    this.setState({ 
      selData: []
    }, () => {
      for(var i=0; i<objects.length; i++) {
        Object.values(objects[i]).map(obj => {
          if(obj.toLowerCase().indexOf(toSearch)!=-1) {
            results.push(objects[i]);
          }
        })
      }
      this.setState({ 
        selData: [ ...new Set(results) ]
      })
    })  
  }

  _togFad = (val, noAnim) => {
    Animated.timing(this.state.listFade, {
      toValue: val,
      duration: noAnim?0:500,
      useNativeDriver: false
    }).start()
  }

  _togLab = (mVal, sVal) => {
    Animated.parallel([
      Animated.timing(this.state.modFad, {
        toValue: mVal,
        duration: 500,
        useNativeDriver: false
      }),
      Animated.timing(this.state.sizFad, {
        toValue: sVal,
        duration: 500,
        useNativeDriver: false
      }),
    ]).start(()=>this.setState({ 
      focusS: sVal?{ borderBottomColor: '#fedb1b', borderBottomWidth: 2 }:{}, 
      focusM: mVal?{ borderBottomColor: '#fedb1b', borderBottomWidth: 2 }:{} 
    }, this.props.isLoading(false)))
  }
}

export class RebateButton extends React.Component {
  constructor (props){
    super (props);
  }

  render (){
    const { leftIcon, text, icon, action } = this.props;
	  
    return (    
        <Button hitSlop={ios?{}:{ top: 20, left: 50, right: 50, bottom: 20 }} onPress={ action } _pressed={{ opacity: 0.75 }}
        style={[ { backgroundColor: '#21e7b6', width: '80%', justifyContent:'center', alignSelf: 'center', 
        shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowRadius: 20, shadowOpacity: 1.0, borderRadius: 50 }, 
        { ...this.props.style }]}>
            { leftIcon }{ text }{ icon }
        </Button>
    );
  }
}

export class FormProcess extends React.Component {
  constructor (props){ super (props) 
    this.state = {
    }
  }

  render (){
    const { fields, messages, updateFormVal, values } = this.props;
	  
    return fields.map(f=>{
      switch (true) {
        case (['text', 'email', 'phone', 'hidden'].indexOf(f.type)>-1):
          return <View key={ f.id }>            
              <InputField ref={r=>this['input_'+f.id]=r} value={ values['input_'+f.id]} style={{ }} placeholder={ f.label } height={ 110 } />
              {messages['input_'+f.id] && <AcuminProCondensed style={{ color: '#fff' }}>{ messages['input_'+f.id] }</AcuminProCondensed>}
            </View>
          break
        case ('textarea' == f.type):
          return <View key={ f.id }>            
            <TextAreaField ref={r=>this['input_'+f.id]=r} style={{ }} value={ values['input_'+f.id]} placeholder={ f.label } height={ 110 } />
            {messages['input_'+f.id] && <AcuminProCondensed style={{ color: '#fff' }}>{ messages['input_'+f.id] }</AcuminProCondensed>}
          </View>
          break
        case ('select' == f.type):
          return <View key={ f.id } style={{ display: (f.id!=12||f.id==10||((values.input_10=='Canada'&&f.id!=11)||(values.input_10=='USA'&&f.id!=12)))?'flex':'none' }}>
            <TouchableOpacity onPress={ e=>this['rnPckr'+f.id].togglePicker() }>
              <InputField ref={r=>this['input_'+f.id]=r} value={ values['input_'+f.id]} style={{ }} placeholder={ f.label } height={ 110 } disabled={ true} />
            </TouchableOpacity>
            {messages['input_'+f.id] && <AcuminProCondensed style={{ color: '#fff' }}>{ messages['input_'+f.id] }</AcuminProCondensed>}
            <RNPickerSelect
              ref={r=>this['rnPckr'+f.id]=r}
              onValueChange={ (val, i) => {
                if (!val) return
                this.setState({ }, ()=>{ 
                  updateFormVal({ id: 'input_'+f.id, val }); 
                  this['input_'+f.id].fieldRef.setValue(val)
                })
              }}
              items={ f.choices.map(({ text: label, value }, i)=>({ label, value })) }
              style={{ 
                viewContainer: { opacity: 0, position: 'absolute', width: '100%', height: '100%', zIndex: ios?-1:1 },
                inputAndroid: { color: '#fff' },
                inputIOS: { color: '#fff' }
              }}
            />
          </View>
          break
      }
    })
  }
}

export class SelectField extends React.Component {
  constructor (props){ super (props) 
    this.state = {
      selected: null,
      placeholder: ''
    }
  }

  componentDidMount = () => {
    this.setState({
      placeholder: this.props.label
    })
  }

  render (){
    const { data, disabled, filSer, inputChange, label, renderLeftAccessory } = this.props
    const { placeholder, selected } = this.state
    
    return <View style={{ }}>
      <TouchableOpacity onPress={ ()=>this.selRnPckr.togglePicker() }>
        <InputField ref={r=>this.selRef=r} style={{ }} placeholder={ ios?placeholder?placeholder:label:selected } height={ 110 } 
          disabled={ (typeof disabled=='boolean')?disabled:true } renderLeftAccessory={ renderLeftAccessory } />
      </TouchableOpacity>
      <RNPickerSelectCustom
        ref={r=>this.selRnPckr=r}
        onValueChange={ (val, i) => {
          if (val == 'undefined' || val == null) return
          this.setState({ selected: val }, () => {})//console.log(this.state.selected))
        }}
        items={ data.filter(i=>i.label!=null) }
        style={{ 
          viewContainer: { opacity: 0, position: 'absolute', width: '100%', height: '100%', zIndex: ios?-1:1 },
          inputAndroid: { color: '#fff' },
          inputIOS: { color: '#fff' },
          iconContainer: {
            top: 5,
            right: 15,
          },
        }}
        //placeholder={{ label: placeholder }}
        onDonePress={ this._donePress }
        disabled={ !data.length }
        change={ inputChange }
        filSer={ filSer }
      />
    </View>
  }

  _donePress = () => {
    let sel = this.state.selected
    
    this.setState({ 
      placeholder: (typeof sel != 'undefined')?(Number.isInteger(sel)?this.props.data[sel].label:sel):'ALL'
    }, ()=>this.props.getAutoFil(sel))
  }
}

export class SizePicker extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      tire: { model: null, size: null },
      selData: [],
      focusM: { },
      focusS: { borderBottomColor: '#fedb1b', borderBottomWidth: 2 },
      checked: { model: null, size: null },
      listFade: new Animated.Value(0),
      modFad: new Animated.Value(0),
      sizFad: new Animated.Value(1)
    };
  }

  componentDidMount = () => this.setState({ checked: this.props.selected })

  render () {
    const { closeTSel, selected, tireModels, tireSizes } = this.props
    const { checked, focusM, focusS, listFade, modFad, selData, sizFad } = this.state
    
    return (      
      <View style={{ backgroundColor: '#fff', width: '100%', height: '92%', top: '8%', borderTopLeftRadius: 15, borderTopRightRadius: 15 }}>
        <View style={{ width: '60%', alignSelf: 'center', flexDirection: 'row', marginTop: 30 }}>
          <View style={{ width: '50%', borderRightColor: '#d2d2d2', borderRightWidth: 1, height: 35 }}>
            <TouchableOpacity onPress={ ()=>this.setState({ selData: [], focusM: { borderBottomColor: '#fedb1b', borderBottomWidth: 2 }, focusS: {}, tire: { model: null, size: null } }, ()=>{this._togLab(1, 0);this._togFad(0, true);this._togFad(1)})} hitSlop={ { top: 20, left: 20, right: 20, bottom: 20 } }>
              <View style={[ { position: 'absolute', alignSelf: 'center', marginTop: 7.5 } ]}>
                <AcuminProCondensedSemiBold style={{ fontSize: 18, color: Object.keys(focusM).length?'#000':'#a7a7a8' }}>MODEL</AcuminProCondensedSemiBold>
                <Animated.View style={{ backgroundColor: '#fedb1b', width: '100%', height: 2, opacity: modFad }} />
              </View>
            </TouchableOpacity>
          </View>
          <View style={{ width: '50%', borderRightColor: '#d2d2d2', height: 35 }}>
            <View style={[ { position: 'absolute', alignSelf: 'center', marginTop: 7.5 } ]}>
              <AcuminProCondensedSemiBold style={{ fontSize: 18, color: Object.keys(focusS).length?'#000':'#a7a7a8' }}>SIZE</AcuminProCondensedSemiBold>
              <Animated.View style={{ backgroundColor: '#fedb1b', width: '100%', height: 2, opacity: sizFad }} />
            </View>
          </View>
        </View>
        <View style={{ width: '80%', alignSelf: 'center', marginTop: 20 }}>
          <View style={{ width: '70%', flexDirection: 'row' }}>
            <TextField
              label={ <Text style={{ lineHeight: 20 }}><FontAwesome style={{ color: '#89898d' }} name={'search'} size={15}></FontAwesome> <Text style={{ fontSize: 18 }}>Search</Text></Text> }
              ref={ ref => this.tireSearch = ref }
              tintColor={ '#89898d' }
              baseColor={ '#89898d' }
              lineWidth={ 0 }
              activeLineWidth={ 0 }
              textColor={ '#000' }
              containerStyle={{ width: '100%' }}
              inputContainerStyle={{
                borderRadius: 15,
                backgroundColor: '#eaeaed',
                paddingLeft: 15,
                paddingTop: 5,
                margin: 5,
                height: 50,
                marginTop: 0
              }}
              style={[{ fontFamily: 'acumin-pro-condensed-semi-bold', top: -2.5, letterSpacing: 2 }]}
              labelTextStyle={{ marginLeft: 5 }}
              contentInset={{ label: -5, input: -10 }}
              onChangeText={ this._processQuery }
            />
            <TouchableOpacity onPress={ closeTSel }>
              <Text style={{ color: '#236cf6', padding: 15, fontSize: 18 }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Animated.View style={{ width: '75%', alignSelf: 'center', marginTop: 0, marginBottom: 100, opacity: listFade }}>              
          <FlatList
            data={ selData.length?selData:tireSizes.filter(s=>s.model_id==selected.model) }           
            renderItem={({item, index}) => <View style={{ fontSize: 17, borderTopColor: '#d6d6d7', borderTopWidth: 1 }}>
                <TouchableOpacity style={{ paddingTop: 7.5, paddingBottom: 7.5, flexDirection: 'row', alignItems: 'center' }} onPress={ () => this._tirSel({ 'size': item }) }>
                  <AcuminProCondensed style={{ width: '80%', paddingTop: ios?8:0, paddingBottom: ios?5:0 }}>{ item.value }</AcuminProCondensed>
                  <FontAwesome style={{ width: '20%', textAlign: 'right', display: (selData.length && this.state.tire.model)?(checked.size==item.id?'flex':'none'):(checked.model==item.id?'flex':'none') }} name={'check'} />
                </TouchableOpacity>
              </View>}
            style={{ marginBottom: 80 }}
            indicatorStyle='white'
            keyExtractor={ item=>item.id }
            onLayout={ ()=>this._togFad(1) }
          />
        </Animated.View>
      </View>
    );
  }

  _tirSel = obj => {
    const { index, tireSizes, tSelDon } = this.props
    const { selData, checked } = this.state
    this.tireSearch.setValue('')
    
    
    this.setState({ checked: { ...checked, size: obj.size.id }})
    setTimeout(()=>{
      this.setState({ 
        tire: { ...this.state.tire, ...obj, index },
        checked: { ...checked, size: obj.size.id }
      }, ()=>tSelDon(this.state.tire))        
    }, 500)
  }

  _processQuery = async(q) => {
    const { tireModels, tireSizes } = this.props
    if (!q) {
      if (this.state.tire.model) return this.setState({ selData: tireSizes.filter(s=>s.model_id==this.state.tire.model.id) })
      else return this.setState({ selData: [] })
    }
    const selDataCpy = tireSizes.filter(s=>s.model_id==this.props.selected.model)

    let results = [];    
    let objects = selDataCpy;    
    let toSearch = q.toLowerCase();    
    this.setState({ 
      selData: []
    }, () => {
      for(var i=0; i<objects.length; i++) {
        Object.values(objects[i]).map(obj => {
          if(obj.toLowerCase().indexOf(toSearch)!=-1) {
            results.push(objects[i]);
          }
        })
      }
      this.setState({ 
        selData: [ ...new Set(results) ]
      })
    })  
  }

  _togFad = (val, noAnim) => {
    Animated.timing(this.state.listFade, {
      toValue: val,
      duration: noAnim?0:500,
      useNativeDriver: true
    }).start()
  }

  _togLab = (mVal, sVal) => {
    Animated.parallel([
      Animated.timing(this.state.modFad, {
        toValue: mVal,
        duration: 500,
        useNativeDriver: true
      }),
      Animated.timing(this.state.sizFad, {
        toValue: sVal,
        duration: 500,
        useNativeDriver: true
      }),
    ]).start(()=>this.setState({ 
      focusS: sVal?{ borderBottomColor: '#fedb1b', borderBottomWidth: 2 }:{}, 
      focusM: mVal?{ borderBottomColor: '#fedb1b', borderBottomWidth: 2 }:{} 
    }, this.props.isLoading(false)))
  }
}

export class SizePickerButton extends React.Component {
  constructor(props) {
    super(props); 
    this.state = {
      showAndPckr: false,
      tireSizesFil: [],
      model: {}
    };
  }

  render () {
    const { andPckr, borderColor, btnStyle, index, labelCol, pckrClr, pckrLabels, showBorder, showClr, showPicker, style, tireModels, tireSizes  } = this.props
    const { model, showAndPckr, tireSizesFil } = this.state

    return (
      <View style={[{ flexDirection: 'row' }, style ]}>
        <Button onPress={ ev => (/*ios?*/showPicker({ type: 'tire', index, shown: true })/*:this._androidPckr()*/) } style={{ borderRadius: 15, padding: 15, backgroundColor: 'rgba(97, 104, 105, 0.25)', width: '90%', height: 65, borderWidth: (showClr&&showBorder)?1:0, borderColor: borderColor?borderColor:'#21e7b6', ...btnStyle }}>
          <AcuminProCondensedSemiBold style={{ color: labelCol?labelCol:'#fff', paddingTop: ios?9:0, letterSpacing: 2, fontSize: 16 }}>
            { pckrLabels.tm }
            <AcuminProCondensedSemiBold style={{ fontSize: 14, color: '#fedb1b' }}>{ pckrLabels.sm && "\n" + pckrLabels.sm }</AcuminProCondensedSemiBold>
          </AcuminProCondensedSemiBold>
          <TouchableOpacity style={{ padding: 10 }} onPress={ ev => showClr?pckrClr():(/*ios?*/showPicker({ type: 'tire', index, shown: true })/*:this._androidPckr()*/) }>
            <Ionicons name={ showClr?'ios-close-circle':'ios-arrow-forward' } size={ showClr?25:20 } color="#fff" style={{ textAlign: 'center', padding: 0, right: -10 }} />
          </TouchableOpacity>
        </Button>
      </View>
    );
  }

  _androidPckr = () => {
    this.setState({
      showAndPckr: true
    }, this.androidPckrM.open)
  }
}

const styles = StyleSheet.create ({
  calIcon: {
    backgroundColor: '#21e7b6', 
    width: 35, 
    height: 35, 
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