import React from 'react';
import { 
  Animated, 
  Platform, 
  StyleSheet, 
  ScrollView,
  Dimensions,
  Text,
  View,
  ImageBackground,
  Picker,
} from 'react-native';
import moment from 'moment';
import Constants from 'expo-constants'
import { RebateHeader } from '../Header';
import { DatePckr, InputField, StepsLabel, GoogleAutocomplete, RadioBtn, TirePicker2, TirePicker3, RebateButton } from '../../components/Earn/Form';
import { FontAwesome, FontAwesomeSolid } from '../../components/FontAwesome';
import { LinearGradient } from 'expo-linear-gradient';
import AnimateNumber from 'react-native-animate-number';
import { xhr, _notifyH } from '../../components/Helper';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import phoneFormatter from 'phone-formatter';
import RNPickerSelect from 'react-native-picker-select';
import sha256 from 'sha256';
import validator from 'email-validator'
import * as SecureStore from 'expo-secure-store'
import ModalSelector from 'react-native-modal-selector'
import { ModalComponent } from '../../components/Modal';
import { ActivityIndicatorComp } from '../../components/ActivityIndicator';
import { 
  AcuminProCondensed, 
  AcuminProCondensedBold,
  AcuminProCondensedLight,
  AcuminProCondensedSemiBold,
  AcuminProCondensedBlack
} from '../../components/StyledText';

const ios = Platform.OS == 'ios' ;
const { width: ViewportWidth, height: ViewportHeight } = Dimensions.get('window');
export class Submission extends React.Component {
  
  constructor(props) {
    super(props);
    this.state = {
      tireSelector: [{model: null, size: null}],
      formVal: formValDef, 
      chosenDate: moment(new Date()).format('MM/DD/YYYY'),
      progress: new Animated.Value(0.25),
      progressIndicator: 25,
      tireModels: [],
      tireSizes: [],
      radioProps: [
        {label: 'YES', value: 'yes' },
        {label: 'NO', value: 'no' }
      ],
      radioPropsRebType: [
        {label: 'PHYSICAL', value: 'physical' },
        //{label: 'VIRTUAL', value: 'virtual' }
      ],
      step: 1,
      leftIco: 'ios-close', 
      leftIcoSze: 32.5,
      tire2Show: false,
      errors: errorsDefault,
      tireModErr: '',
      pckrLabels: this.pckrLabelsDef(),
      pckrObj: { type: 'tire', index: 0, shown: false },
      tireSel: 0,
      sizeSel: 0,
      tireSizesFil: [],
      dpdnObj: {},
      state: '',
      adPckr: false,
      stPrLabel: '',
      regPckr: states,
      regSel: null,
      showTSel: false,
      tSelIn: 0,
      country: null
    };
  }

  componentDidMount = async () => { 
    this._checkForRebates(this.state.formVal.date)
    this._getTireModelsSizes()
    let state = await SecureStore.getItemAsync("state")
    let country = await SecureStore.getItemAsync("country")?await SecureStore.getItemAsync("country"):'USA'
    let userid = await SecureStore.getItemAsync("userid")
    let email = await SecureStore.getItemAsync("email")

    if (await SecureStore.getItemAsync("country")=='USA') {
      this.setState({
        stPrLabel: 'State',
        regPckr: states
      })
    } else {    
      this.setState({
        stPrLabel: 'Province',
        regPckr: prov
      })
    }
    
    // Set initial state values
    let dpdn
    try {
      dpdn = await SecureStore.getItemAsync("dpdn")
    } catch(err) {
      _notifyH( email + ' - rebate submission: SecureStore ' + err, {}, r=>{})
      alert('The app has encountered an error and may not work properly.')
    }
    let dpdnObj = this._getDpdn(dpdn?dpdn:global.dpdn, email)
    this.setState({ isLoading: true, formVal: {...formValDef, ...dpdnObj, country, userid}, dpdnObj, country })
  }

  _checkForRebates = (date) => {
    xhr(Constants.expoConfig.extra.endpoints.rebateSubmission, r => {
      console.log('_submitRebate', r)
      if (r.error ) this.setState({ tireModErr: r.error })
      else {
        this.setState({ 
          tireModErr: '' 
          //formVal: {...formValDef, ...dpdnObj }, dpdnObj })
        })
    }
    }, {}, this._serialize({date, action: 'rebate-submission', step: 1, onlineDealer: 15}), 'POST', { name: 'x-from', value: 'dppapp' })
  }

  _getTireModelsSizes = () => {
    xhr(Constants.expoConfig.extra.endpoints.dmtAjax, ({ models, sizes }) => {
      //console.log(models, sizes)
      this.setState({
        tireModels: models.map(({ name: value, id }) => {
          return { value, id };
        }),
        tireSizes: sizes.map(({ name: value, id, model_id }) => {
          return { value, id, model_id };
        }),
        isLoading: false
      })
    }, {}, this._serialize({ action: 'rebate_preload' }), 'POST', { name: 'x-from', value: 'dppapp' })
  }

  pckrLabelsDef = () => [ { tm: 'TIRE #1', sm: '' }, { tm: 'TIRE #2', sm: '' } ]

  render() {
    const { adPckr, chosenDate, country, dpdnObj, errors, formVal, isLoading, progress, progressIndicator, radioProps, radioPropsRebType, step, stPrLabel, tireModels, tireSizes } = this.state;
    const { leftIco, leftIcoSze, tire2Show, tireModErr, pckrLabels, pckrObj, regPckr, regSel, showTSel, sizeSel, tireSel, tSelIn, tireSizesFil } = this.state;
    const width = this.state.progress.interpolate(
      {
        inputRange: [0, 1],
        outputRange: [0, ViewportWidth + 27.5] // (ViewportWidth * progress) + (progress==1?27.5:15)
      }
    );

    return (
      
      <View style={{ flex: 1, backgroundColor: '#1f2729' }}>{ this.state.isLoading && <ActivityIndicatorComp /> }
        <ImageBackground source={require('../../assets/images/______-rebate-dash.jpg')} style={{ flex: 1 }}>        
          <RebateHeader text={ 'SUBMIT REBATES' } leftAct={ () => {
            switch (true) {
              case step==1:
                this.props.leftAct()
                break;
              case step==2:
                this.setState({ step: 1, leftIco: 'ios-close', leftIcoSze: 32.5 }, this._animateProgress(0.25, 25)) 
                this._saveFields()
                break;
              case step==3:
                this.setState({ step: 1, leftIco: 'ios-close', leftIcoSze: 32.5, formVal: {...formValDef, ...dpdnObj, country }, pckrLabels: this.pckrLabelsDef(), tire2Show: false, sizeSel: 0, tireSel: 0 }, this._animateProgress(0.25, 25)) 
                break;
            }
            this.setState({ adPckr: false })
        }} rightHidden={ true } leftIco={ leftIco } leftIcoSze={ leftIcoSze } />    
          <View style={{ width: '100%', backgroundColor: '#000' }}>
            <Animated.View style={{ width: width, marginLeft: -15 }}>
              <LinearGradient
                colors={['rgba(34, 231, 182, 1)', 'rgba(103, 235, 180, 1)', 'rgba(199, 232, 94, 1)', 'rgba(255, 224, 0, 1)']}
                start={[0, 1]} end={[1, 0]}
                style={{
                  height: 30,
                  borderRadius: 15,
                  justifyContent: 'center',
                  alignItems: 'center',
                  width: '100%'
                }}
              >
                <AcuminProCondensedBold style={{ paddingTop: ios?7.5:0, letterSpacing: 1 }}>
                  { progressIndicator < 100 ? <Text><AnimateNumber value={ progressIndicator } countBy={ 1 } interval={ 1 }  timing="easeIn" />% DONE</Text> : 'ALL SET! CUSTOMER ACTION REQUIRED.' }
                </AcuminProCondensedBold>
              </LinearGradient>
            </Animated.View>
          </View>

          { /* Step 1 */ }
          { step == 1  && <ScrollView style={{ flex: 0.9 }} keyboardShouldPersistTaps='always'>
            <View style={{ marginTop: 40 }}>
              <View style={{ justifyContent: 'center', alignItems: 'center', width: '90%', alignSelf: 'center' }}>
                <View style={{ width: '100%' }}>
                  <StepsLabel number={ 1 } text={ 'SELECT PURCHASE DATE:'} />
                  <View style={[ styles.datePckr ]}>
                    <DatePckr chosenDate={ chosenDate } updateDate={ chosenDate => {this._checkForRebates(chosenDate); this.setState({ chosenDate }); this._updateFormval('date', chosenDate)} } />
                  </View>  
                </View>   
              </View>

              <View style={{ width: '90%', alignSelf: 'center', marginTop: 10 }}>  
                <View style={{ marginTop: 20 }}>                
                  <StepsLabel number={ 2 } text={ 'SELECT TIRE(S) SOLD:'} />
                  <View style={{ flex: 1, justifyContent: 'center', width: '100%', alignItems: 'center', alignSelf: 'center', marginTop: 10 }}>
                    <View style={{ width: '100%' }}>
                      <View style={{ paddingTop: 15, paddingBottom: 15, backgroundColor: 'rgba(0, 0, 0, 0.4)', alignItems: 'center' }}>
                        <TirePicker2 andPckr={ this._andPckr } pckrLabels={ pckrLabels[0] } pckrClr={ () => this._clearPckr(0) } tireModels={ tireModels } tireSizes={ tireSizes } index={0} showPicker={ ()=>this.setState({ showTSel: true, tSelIn: 0, tireModErr: '' })/*pckrObj => this.setState({ pckrObj, tireModErr: '' })*/ } />
                      </View>
                      { tire2Show && <View style={{ paddingTop: 15, paddingBottom: 15, backgroundColor: 'rgba(0, 0, 0, 0.4)', alignItems: 'center', marginTop: 10 }} tireModels={ tireModels } tireSizes={ tireSizes }>
                        <TirePicker2 andPckr={ this._andPckr } pckrLabels={ pckrLabels[1] } pckrClr={ () => this._clearPckr(1) } tireModels={ tireModels } tireSizes={ tireSizes } index={1} showPicker={ ()=>this.setState({ showTSel: true, tSelIn: 1, tireModErr: '' })/*pckrObj => this.setState({ pckrObj, tireModErr: '' })*/ } />
                      </View>}
                    </View>
                    <View style={{ marginTop:20, display: tireModErr?'flex':'none' }}><AcuminProCondensed style={{ color: '#fff', fontSize: 16 }}>{ tireModErr }</AcuminProCondensed></View>
                    <View style={{ backgroundColor: 'rgba(0, 0, 0, 0.4)', width: '100%', alignItems: 'center', justifyContent: 'center', marginTop: 20 }}>
                      <View style={{ flexDirection: 'row', padding: 10 }}>
                        <AcuminProCondensedSemiBold style={{ fontSize: 15, letterSpacing: 2, color: '#fff', alignSelf: 'center', marginTop: ios?5:0  }}>SOLD A SERVICE TOO?  </AcuminProCondensedSemiBold>
                        <View style={{ marginTop: 5 }}><RadioBtn radioProps={ radioProps } selected={ formVal.received_service } toggle={ i => this._updateFormval('received_service', i) } /></View>
                      </View>
                    </View>
                    <View style={{ backgroundColor: 'rgba(0, 0, 0, 0.4)', width: '100%', alignItems: 'center', justifyContent: 'center', marginTop: 20 }}>
                      <View style={{ flexDirection: 'row', padding: 10, alignItems: 'center', paddingRight: 0 }}>
                        <AcuminProCondensedSemiBold style={{ fontSize: 15, letterSpacing: 2, color: '#fff', alignSelf: 'center', marginTop: ios?5:0  }}>REBATE TYPE  </AcuminProCondensedSemiBold>
                        <View style={{ marginTop: 5 }}><RadioBtn radioProps={ radioPropsRebType } selected={ formVal.rebate_type } initial={ 0 } toggle={ i => this._updateFormval('rebate_type', i) } /></View>
                      </View>
                    </View>
                  </View>  
                </View>
              </View>

              <View style={{ justifyContent: 'center', borderColor: '#fff', width: '90%', alignSelf: 'center', marginTop: 40, marginBottom: 50 }}>
                <RebateButton 
                  text={ <View style={{ flexDirection: 'row' }}>
                      <AcuminProCondensedBlack style={{ fontSize: 16, letterSpacing: 2, paddingTop: ios ? 5 : 0 }}>NEXT: </AcuminProCondensedBlack>
                      <AcuminProCondensedSemiBold style={{ fontSize: 16, letterSpacing: 2, paddingTop: ios ? 5 : 0 }}>CUSTOMER INFO   </AcuminProCondensedSemiBold>
                      <FontAwesome style={{ color: '#000', paddingTop: ios?2.5:0 }} name={'arrow-right'} size={16}></FontAwesome>
                    </View> }
                  action={ this._validateStep1 }
                  style={{ paddingTop: 15, paddingBottom: 15 }}
                />            
              </View>
            </View>
          </ScrollView>}

          { /* Step 2 */ }
          { step == 2 && <KeyboardAwareScrollView innerRef={r=>this.kScrollVw=r} style={{ flex: 0.9 }} extraHeight={120}>
            <View style={{ marginTop: 40 }}>
              <View style={{ justifyContent: 'center', alignItems: 'center', width: '90%', alignSelf: 'center' }}>
                <View style={{ flex: 1, width: '100%' }}> 
                  <StepsLabel number={ 3} text={ 'CUSTOMER INFORMATION:'} />
                    <View style={{ backgroundColor: 'rgba(0, 0, 0, 0.4)', padding: 10, marginTop: 10 }}>
                      <InputField style2={{ top: ios?2.5:5 }} ref={ r=>this.first_name=r } nxtFocus={ () => this.last_name.fieldRef.focus() } placeholder='FIRST NAME' value={ formVal.first_name } error={ errors.first_name } />
                      <InputField style2={{ top: ios?2.5:5 }} ref={ r=>this.last_name=r } nxtFocus={ () => this.phone.fieldRef.focus() } placeholder='LAST NAME' value={ formVal.last_name } error={ errors.last_name } />
                      <InputField style2={{ top: ios?2.5:5 }} ref={ r=>this.phone=r } nxtFocus={ () => this.email.fieldRef.focus() } placeholder='PHONE' value={ formVal.phone } keyboardType={ 'phone-pad' } error={ errors.phone } />
                      <InputField style2={{ top: ios?2.5:5 }} ref={ r=>this.email=r } nxtFocus={ () => this.invoice.fieldRef.focus() } placeholder='EMAIL' keyboardType={ 'email-address' } value={ formVal.email } error={ errors.email } />
                      <InputField style2={{ top: ios?2.5:5 }} ref={ r=>this.invoice=r } nxtFocus={ () => this.street.fieldRef.focus() } placeholder='RECEIPT #' value={ formVal.invoice } error={ errors.invoice } />
                    </View>
                </View>   
              </View>

              <View style={{ width: '90%', alignSelf: 'center', marginTop: 10 }}>  
                <View style={{ flex: 1, marginTop: 20 }}>                
                  <StepsLabel number={ 4 } text={ 'CUSTOMER ADDRESS:'} />
                  <View style={{ backgroundColor: 'rgba(0, 0, 0, 0.4)', padding: 10, marginTop: 10 }}>
                    {/*<GoogleAutocomplete ref={ r=>this.streetG=r } nxtFocus={ () => this.subpremise.fieldRef.focus() } street={[ formVal.street, errors.street ]} autofill={ (data, details) => this._autofill(details) } />*/}
                    <View style={{ zIndex: -1 }}>
                      <View><InputField style2={{ top: ios?2.5:5 }} ref={ r=>this.street=r } nxtFocus={ () => this.subpremise.fieldRef.focus() } placeholder='STREET ADDRESS' value={ formVal.street } error={ errors.street } /></View>
                      <InputField style2={{ top: ios?2.5:5 }} ref={ r=>this.subpremise=r } nxtFocus={ () => this.locality.fieldRef.focus() } placeholder='ADDRESS 2 (optional)' value={ formVal.address2 } />
                      <InputField style2={{ top: ios?2.5:5 }} ref={ r=>this.locality=r } nxtFocus={ () => this.administrative_area_level_1.fieldRef.focus() } placeholder='CITY' value={ formVal.city } error={ errors.locality } />
                      <InputField style2={{ top: ios?2.5:5 }} ref={ r=>this.administrative_area_level_1=r } stPrPckr={  ()=> this.setState({ adPckr: true }, ()=>{ios?this.rnPckr.togglePicker():this.androidAdPckr.open();/*setTimeout(this.kScrollVw.props.scrollIntoView,100)*/} )} KeyboardDis={ false } nxtFocus={ () => this.postal_code.fieldRef.focus() } placeholder={ (formVal.country=="USA")?'STATE':'PROVINCE' } value={ formVal.state } error={ errors.administrative_area_level_1 } />
                      <InputField style2={{ top: ios?2.5:5 }} ref={ r=>this.postal_code=r } nxtFocus={ () => {}/*setTimeout(this.kScrollVw.props.scrollIntoView,250)*/ } placeholder={ (formVal.country=="USA")?'ZIP':'POSTAL CODE' } value={ formVal.zip } keyboardType={ (formVal.country=="USA")?'numeric':'default' } error={ errors.postal_code } />
                    </View>
                  </View>
                </View>
              </View>

              <View style={{ justifyContent: 'center', width: '90%', alignSelf: 'center', marginTop: 40, marginBottom: 100 }}>
                <RebateButton 
                  text={ <View style={{ flexDirection: 'row', paddingTop: 5, paddingBottom: 5 }}>
                      <AcuminProCondensedBlack style={{ fontSize: 16, letterSpacing: 2, paddingTop: ios ? 5 : 0 }}>NEXT: </AcuminProCondensedBlack>
                      <AcuminProCondensedSemiBold style={{ fontSize: 16, letterSpacing: 2, paddingTop: ios ? 5 : 0 }}>UPLOAD  </AcuminProCondensedSemiBold>
                      <FontAwesome style={{ color: '#000', paddingTop: ios?2.5:0 }} name={'arrow-right'} size={16}></FontAwesome>
                    </View> }
                  action={ this._validateStep2 }
                />            
              </View>
            </View>
          </KeyboardAwareScrollView>}

          { /* Step 3 */ }
          { step == 3 && <ScrollView style={{ flex: 0.9 }} keyboardShouldPersistTaps='always'>
            <View style={{ marginTop: 30 }}>
              <View style={{ justifyContent: 'center', alignItems: 'center', width: '90%', alignSelf: 'center' }}>
                <View style={{ flex: 1, width: '100%' }}> 
                  <View style={{ backgroundColor: 'rgba(0, 0, 0, 0.25)', padding: 10, marginTop: 20, alignItems: 'center', justifyContent: 'center', paddingTop: 40, paddingBottom: 40 }}>
                    <AcuminProCondensedSemiBold style={[ styles.defaultSemiBold, { } ]}>WE'VE SENT AN EMAIL TO:</AcuminProCondensedSemiBold>
                    <View style={{ borderWidth: 1, borderColor: '#21e7b6', borderRadius: 10, paddingTop: ios?5:0, width: '90%', alignItems:'center', marginTop: 20 }}>
                      <AcuminProCondensedLight numberOfLines={1} style={{ color: '#6fedce', letterSpacing: 2, fontSize: 21, padding: 15 }}>{ formVal.email.toUpperCase() }</AcuminProCondensedLight>
                    </View>
                    <AcuminProCondensed style={{ color: '#fff',  fontSize: 17, padding: 10, width: '90%', textAlign: 'center', marginTop: 20 }}>
                      Customers must click the confirmation link in the email to complete the rebate process.
                    </AcuminProCondensed>
                  </View>
                  <View style={{ marginTop: 10, paddingTop: 40, paddingBottom: 30, justifyContent: 'center', width: '85%', alignSelf: 'center' }}>
                    <AcuminProCondensedSemiBold style={[ styles.defaultSemiBold, { fontSize: 18 } ]}>CURRENTLY WITH YOUR CUSTOMER?</AcuminProCondensedSemiBold>
                    <AcuminProCondensed style={{ fontSize: 16, color: '#fff' }}>
                    <Text style={{ color: '#b5b5b5' }}>It's best to have customers check for the email before they leave your shop.</Text> Click the button below if they are having issues.
                    </AcuminProCondensed>
                  </View>
                </View>   
              </View>

              <View style={{ justifyContent: 'center', width: '90%', alignSelf: 'center', marginTop: 10, marginBottom: 50 }}>
                <RebateButton 
                  text={ <View style={{ flexDirection: 'row', paddingTop: 5, paddingBottom: 5 }}>
                      <AcuminProCondensedBold style={{ fontSize: 16, letterSpacing: 2, paddingTop: ios ? 5 : 0 }}>   TROUBLESHOOTING TOOLS</AcuminProCondensedBold>
                      <FontAwesome style={{ color: '#000', marginLeft: 10 , top: ios?2.5:0}} name={'cogs'} size={16}></FontAwesome> 
                    </View> }
                  action={ () => { this.props.troubleshoot(formVal) }}
                  style={{ backgroundColor: '#fff' }}
                />
                <RebateButton 
                  text={ <View style={{ flexDirection: 'row', paddingTop: 5, paddingBottom: 5 }}>
                      <AcuminProCondensedBlack style={{ fontSize: 16, letterSpacing: 2, paddingTop: ios ? 5 : 0 }}>SUBMIT ANOTHER REBATE   </AcuminProCondensedBlack>
                      <FontAwesome style={{ color: '#000', top: ios?2.5:0 }} name={'arrow-right'} size={16}></FontAwesome>
                    </View> }
                  action={ () => { this.setState({ step: 1, formVal: {...formValDef, ...dpdnObj, country }, pckrLabels: this.pckrLabelsDef(), tire2Show: false, sizeSel: 0, tireSel: 0 }); this._animateProgress(0.25, 25) }}
                  style={{ marginTop: 30 }}
                />   
                {/*<View style={{ marginTop: 40, width: '85%', alignSelf: 'center' }}>
                  <AcuminProCondensedSemiBold style={[ styles.defaultSemiBold, { fontSize: 18 } ]}>New for 2023 - Save time and earn more points!</AcuminProCondensedSemiBold>
                  <AcuminProCondensed style={{ fontSize: 16, color: '#fff', marginTop: 8 }}>By submitting a rebate for a customer, a tire sale using the same invoice will also be submitted automatically for you. You will no longer need to submit a separate tire sale to earn those points. Nothing additional is needed on your end!</AcuminProCondensed>
              </View>    */}  
              </View>
            </View>
          </ScrollView>}
        </ImageBackground>
        {(pckrObj.type == 'tire' && pckrObj.shown && ios) && 
          <Picker
            style={{width: ViewportWidth, backgroundColor: '#fff', position: 'absolute', bottom:0, zIndex: 1 }}
            onValueChange={ ev => { if (!ev) return
              let tireLabels = this.state.pckrLabels
              tireLabels[pckrObj.index].tm =   tireModels.filter(({id})=>id==ev)[0].value
              let tireSizesFil = tireSizes.filter(s=>s.model_id==ev)
              this.setState({ pckrLabels: tireLabels, tireSel: ev, pckrObj: { type: 'size', index: pckrObj.index, shown: true }, tireSizesFil })
              this._updateFormval('models', ev, pckrObj.index)
            }}
            selectedValue={ tireSel }
          >
            <Picker.Item label={ 'Select Tire Model' } value={ 0 } />
            {tireModels.map(model => {
              return <Picker.Item label={ model.value } value={ model.id } />
            })}
          </Picker> }
          { (pckrObj.type == 'size' && pckrObj.shown && ios) && 
          <Picker
          style={{width: ViewportWidth, backgroundColor: '#fff', position: 'absolute', bottom:0, zIndex: 1 }}
          onValueChange={ ev => { if (!ev) return            
            let tireLabels = this.state.pckrLabels
            tireLabels[pckrObj.index].sm = tireSizes.filter(({id})=>id==ev)[0].value
            this.setState({ pckrLabels: tireLabels, sizeSel: ev, pckrObj: { type: 'size', index: pckrObj.index, shown: false } })
            this._updateFormval('sizes', ev, pckrObj.index)
          }}
          selectedValue={ sizeSel }
          >
          <Picker.Item label={ 'Select Tire Size' } value={ 0 } />
          {tireSizesFil.map(model => {
            if (model.value) {
              return <Picker.Item label={ model.value } value={ model.id } />
            }
          })}
          </Picker>}
        { (ios) && <RNPickerSelect
            ref={r=>this.rnPckr=r}
            onDonePress={ () => {        
              if (!this.state.regSel) return false; //this.rnPckr.togglePicker(); setTimeout(this.kScrollVw.props.scrollToEnd, 500) }
              this._updateFormval('state', this.state.regSel)
              this.administrative_area_level_1.fieldRef.setValue(this.state.regSel)
              this.administrative_area_level_1._applyBor(true)
              this.postal_code.fieldRef.focus()
            }}
            onValueChange={(val, i)=>this.setState({ regSel: val })}
            items={ regPckr.map(({ value: label, id: value })=>({ label, value })) }
            style={{ 
              viewContainer: { position: 'absolute', opacity: 1, backgroundColor: '#fff', zIndex: -999 }
            }}
            placeholder={{ label: 'Select ' + stPrLabel, value: null }}
          />
        /*<View><Picker
          style={{width: ViewportWidth, backgroundColor: '#fff', position: 'absolute', bottom:0, zIndex: 1, display: 'none' }}
          onValueChange={ itm => { 
            this.setState({ regSel: itm, adPckr: false })
            this._updateFormval('state', itm)
            this.administrative_area_level_1.fieldRef.setValue(itm)
            this.administrative_area_level_1._applyBor(true)
            this.postal_code.fieldRef.focus()
          }}
          selectedValue={ regSel }
        >
          <Picker.Item label={ 'Select ' + stPrLabel } value={ 0 } />
          {regPckr.map(itm => {
            if (itm.value) {
              return <Picker.Item label={ itm.value } value={ itm.id } />
            }
          })}
        </Picker> 
        
        </View>*/
        }   
        { !ios && <ModalSelector        
          ref={r=>this.androidAdPckr=r}
          data={ regPckr }
          keyExtractor= {item => item.id}
          labelExtractor= {item => item.value}
          onChange={ state => this.setState({ adPckr: false }, () => { 
            this.setState({ adPckr: false });  
            this._updateFormval('state', state.value); 
            this.administrative_area_level_1.fieldRef.setValue(state.value)  
            this.administrative_area_level_1._applyBor(true)
            this.postal_code.fieldRef.focus()
          })}
          onModalClose={ () => this.setState({ adPckr: false }) }
          style={{ position: 'absolute', zIndex: -9999, opacity: 0 }}
        />}
        <ModalComponent type={ 2 } hideClose={ true } showModal={ showTSel }>
          { isLoading && <ActivityIndicatorComp color={ '#000' } /> }
          <TirePicker3 isLoading={ bool=>this.setState({ isLoading: bool })} selected={{ model: formVal.models[tSelIn], size: formVal.sizes[tSelIn] }} tireModels={ tireModels } tSelDon={ this._closeTSel } tireSizes={ tireSizes } index={ tSelIn } closeTSel={ this._closeTSel } />
        </ModalComponent>
      </View> 
    )
  }

  navigate = (route, params) => {
    const { navigate } = this.props.navigation;
    navigate(route, params);
  }

  _autofill = (details) => {
    let street = { street_number: '', route: '' };
    this.street.fieldRef.setValue();
    var componentForm = {
      street_number: 'short_name', // address 1
      route: 'long_name', // address 1
      subpremise: 'long_name', // address 2
      locality: 'long_name', // city
      administrative_area_level_1: 'short_name', // state
      //country: 'long_name',
      postal_code: 'short_name' // zip
    };
    for (let i = 0; i < details.address_components.length; i++) {
      let addressType = details.address_components[i].types[0];
      if (componentForm[addressType]) {
        let val = details.address_components[i][componentForm[addressType]];
        if (addressType == 'street_number' || addressType == 'route') {
          street[addressType] = val;
        } else {
          //if (addressType=='administrative_area_level_1' && this[addressType].fieldRef.value()) continue
          this[addressType].fieldRef.setValue(val)
        }
      }
    }

    this.street.fieldRef.setValue((street.street_number + ' ' + street.route).trimLeft())
    this._updateFormval('street', (street.street_number + ' ' + street.route).trimLeft())
  }

  _animateProgress = (percent, percentString) => {    
    Animated.timing(this.state.progress, { toValue: percent, duration: 750, useNativeDriver: false }).start();
    this.setState({ progressIndicator: percentString });
  }

  _updateFormval = (field, val, i) => {
    let newFormVal = JSON.parse(JSON.stringify(this.state.formVal))
    if (newFormVal[field] instanceof Array) {
      newFormVal[field][i] = val
      if (field == "sizes" && i == 0) { this.setState({ tire2Show: true }) }
    } else {
      newFormVal[field] = val
    }
    this.setState({ formVal: newFormVal }, /*e => console.log(this.state.formVal)*/);
  }

  _submitRebate = ({ files }) => {
    const { formVal } = this.state
    let newFormVal = JSON.parse(JSON.stringify(formVal))
    let userFields = [ 'first_name', 'last_name', 'phone', 'email', 'invoice', 'street' ]

    // Populate user fields object
    userFields.map( name => { newFormVal[name] = this[name].fieldRef.value() })
    newFormVal.address2 = this.subpremise.fieldRef.value()
    newFormVal.city = this.locality.fieldRef.value()
    newFormVal.state = this.administrative_area_level_1.fieldRef.value()
    newFormVal.zip = this.postal_code.fieldRef.value()
    newFormVal.uploadedfiles = files.map(file=>file.url)
    
    this.setState({ isLoading: true })
    //console.log(newFormVal)
    xhr(Constants.expoConfig.extra.endpoints.rebateSubmission, r => {
      //console.log('_submitRebate', r.token)
      if (!r.token) return alert('Submission failed, please try again later.')
      newFormVal.token = r.token
      this.setState({
        isLoading: false,
        step: 3,
        formVal: newFormVal, 
        leftIco: 'ios-close',
        leftIcoSze: 32.5
      }, () => this._animateProgress(1, 100))
      this.props.donRebUp()
    }, {}, this._serialize(newFormVal), 'POST', { name: 'x-from', value: 'dppapp' })
  }

  _serialize = (obj) => {
    var str = [];
    for (var p in obj)
      if (obj.hasOwnProperty(p)) {
        if (obj[p] && typeof obj[p] === 'object' && !Array.isArray(obj[p])) {
          str.push(Object.entries(obj[p]).map(itm => {
            return encodeURIComponent(p) + '[' + itm[0] + ']=' + itm[1]
          }).join('&'));
        } else if (Array.isArray(obj[p])) {
          str.push(obj[p].map(itm => {
            return encodeURIComponent(p) + '[]=' + itm
          }).join('&'));
        } else {
          str.push(encodeURIComponent(p) + "=" + encodeURIComponent(obj[p]));
        }
      }
    return str.join("&");
  }

  _validateStep1 = () => {
    if (this.state.pckrObj.shown) return
    const { formVal } = this.state
    if (!formVal.dpdn) return this.setState({ tireModErr: 'There was an error loading your dealer data. Please notify your ______ representative.' }) 
    //console.log(formVal)
    switch (true) {
      case !formVal.models[0]:
        alert('Please select the model of your First tire.')
        break;
      case !formVal.sizes[0]:
        alert('Please select the size of your First tire.')
        break;
      case formVal.models[1] && !formVal.sizes[1]:
        alert('Please select the size of your Second tire.')
        break;
      default:
        if (!this.state.tireModErr) this._modelHasRebate()
        break;
    } 
  }

  _validateStep2 = () => {  
    const { errors, formVal } = this.state  
    let newErrors = JSON.parse(JSON.stringify(errors))
    let fields = [ 'first_name', 'last_name', 'phone', 'email', 'invoice', 'street', 'locality', 'administrative_area_level_1', 'postal_code' ]
    let valForm = true
    let phone = phoneFormatter.normalize(this.phone.fieldRef.value())
    let email = this.email.fieldRef.value()
    let firstError = null

    fields.map(ref => {
      if (!this[ref].fieldRef.value()) {
        newErrors[ref] = 'This field is required.'
        valForm = false
        if (!firstError) firstError = ref
      } else {
        newErrors[ref] = ''
      }
    })

    if (phone.length != 10 || Number.isInteger(phone)) {
      //this.phone.fieldRef.focus()
      newErrors.phone = 'Phone number is empty or invalid.'     
      valForm = false 
      if (!firstError) firstError = 'phone'
    } else {
      this.phone.fieldRef.setValue(phoneFormatter.format(this.phone.fieldRef.value(), 'NNN-NNN-NNNN'))
      newErrors.phone = ''      
    }
    if (!validator.validate(email)){
      newErrors.email = 'The email address is empty or invalid.'
      valForm = false
      if (!firstError) firstError = 'email'
    }

    this.setState({ errors: newErrors })
    if (valForm) {
      this.props.upload()
    } else {
      if (firstError) this[firstError].fieldRef.focus()
    }
  }

  _modelHasRebate = (model, sizes, step5) => {
    let newFormVal = JSON.parse(JSON.stringify(this.state.formVal))
    newFormVal.step = step5 ? 5 : 4

    this.setState({ isLoading: true })
    xhr(Constants.expoConfig.extra.endpoints.rebateSubmission, r => {
      // console.log('_submitRebate', r)
      if (r.error) {
        this.setState({
          isLoading: false,
          tireModErr: r.error
        })        
      } else {
        if (r.html && r.html[0]) {
          newFormVal.selected_rebate = r.html[0].id
        } else {
          return this._modelHasRebate(model, sizes, true)
        }
        newFormVal.step = 9
        this.setState({ 
          formVal: newFormVal,
          step: 2, 
          leftIco: false, 
          leftIcoSze: false, 
          isLoading: false,
          tireModErr: ''
        }); 
        this._animateProgress(0.5, 50); 
      }
    }, {}, this._serialize(newFormVal), 'POST', { name: 'x-from', value: 'dppapp' })
  }

  _getDpdn = (dpdn, email) => {  
    //if (!dpdn) return this.setState({ isLoading: false }, () => alert('There was an error retrieving your dealer information. Please contact your ______ representative. \nError code: d10'))
    if (!dpdn) this._notify(email)
    return {
      dpdn: dpdn,
      pdn: dpdn,
      d: sha256("pdn" + dpdn),
    }
  }

  _clearPckr = i => {
    const { pckrLabels } = this.state
    this.setState({
      pckrLabels: i?[pckrLabels[0], { tm: 'TIRE #2', sm: '' }]:[{ tm: 'TIRE #1', sm: '' }, pckrLabels[1]], 
      tireModErr: ''
    }); 
    this._updateFormval('models', null, i); 
    setTimeout(()=>this._updateFormval('sizes', null, i), 500) 
  }

  _andPckr = ({ model, size, index}) => {
    const { tireModels, tireSizes } = this.state 
    let pckrLabels = this.state.pckrLabels
    pckrLabels[index].tm = tireModels.filter(({id})=>id==model.id)[0].value
    pckrLabels[index].sm = tireSizes.filter(({id})=>id==size.id)[0].value
    this.setState({ pckrLabels })
    this._updateFormval('models', model.id, index)
    setTimeout(() => this._updateFormval('sizes', size.id, index), 500)
    console.log({ model, size, index})
  }

  _closeTSel = ({ model, size, index }) => {
    const { tireModels, tireSizes } = this.state

    if (model && size) {
      let tireLabels = this.state.pckrLabels
      tireLabels[index].tm = tireModels.filter(({id})=>id==model.id)[0].value
      tireLabels[index].sm = tireSizes.filter(({id})=>id==size.id)[0].value
      this.setState({ pckrLabels: tireLabels, tireSel: model.id, sizeSel: size.id })
      this._updateFormval('models', model.id, index)
      setTimeout(()=>this._updateFormval('sizes', size.id, index),250)
      
    }
    this.setState({ showTSel: false })
  }

  _saveFields = () => {        
    let newFormVal = JSON.parse(JSON.stringify(this.state.formVal))
    let userFields = [ 'first_name', 'last_name', 'phone', 'email', 'invoice', 'street' ]

    // Populate user fields object
    userFields.map( name => { newFormVal[name] = this[name].fieldRef.value() })
    newFormVal.address2 = this.subpremise.fieldRef.value()
    newFormVal.city = this.locality.fieldRef.value()
    newFormVal.state = this.administrative_area_level_1.fieldRef.value()
    newFormVal.zip = this.postal_code.fieldRef.value()

    this.setState({ formVal: newFormVal })
  }

  _notify = ( email, message ) => {
    _notifyH( email + ' - d10 submission rebates', {message}, r=>{
      console.log('_notify', email + ' - d10 submission rebates')
    })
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
  defaultSemiBold: { 
    color: '#fff', 
    letterSpacing: 2,
    fontSize: 16
  },
  datePckr: { 
    justifyContent: 'center', 
    backgroundColor: 'rgba(0, 0, 0, 0.4)', 
    width: '100%', 
    alignItems: 'center', 
    alignSelf: 'center', 
    padding: 20, 
    marginTop: 10
  }
});

const formValDef = {
  date: moment(new Date()).format('MM/DD/YYYY'),
  country: 'USA',
  lang: 'en',
  findDealerType: '',//'In-Store-DealerType',
  other: {
    dealer_name: '',
    address: '',
    city: '',
    state: '',
    zip: '',
  },
  dealerName: '',
  dealerLocation: '',
  'mob-search-by': '',
  'mob-dealer-name': '',
  'mob-dealer-location': '',
  store_selection_type: '',
  dealerWebsite: '',
  onlineDealer: null,
  models: [],
  sizes: [],
  selected_rebate: null,
  first_name: '',
  middle_name: '',
  last_name: '',
  suffix: '',
  phone: '',
  email: '',
  street: '',
  address2: '',
  city: '',
  state: '',
  zip: null,
  invoice: null,
  motorcycleMake: '',
  motorcycleModel: '',
  motorcycleYear: null,
  previous_tire: '______',
  important_tire_quality: 'Made in the USA',
  marketing: 'on',
  terms_accepted: '',
  uploadedfiles:[],
  action: 'rebate-submission',
  step: 9,
  dpdn: null,
  pdn: null,
  received_service: 'no',
  d: null,
  hasService: false,
  userid: null,
  rebate_type: 'physical'
}

const errorsDefault = { first_name: '', last_name: '', phone: '', email: '', invoice: '', street: '', subpremise: '', locality: '', administrative_area_level_1: '', postal_code: '' }
const prov = [{id: "NL", value: "NL"}, {id: "PE", value: "PE"}, {id: "NS", value: "NS"}, {id: "NB", value: "NB"}, {id: "QC", value: "QC"}, {id: "ON", value: "ON"}, {id: "MB", value: "MB"}, {id: "SK", value: "SK"}, {id: "AB", value: "AB"}, {id: "BC", value: "BC"}, {id: "YT", value: "YT"}, {id: "NT", value: "NT"}, {id: "NU", value: "NU"}] 
const states = [{id: "AL", value: "AL"}, {id: "AK", value: "AK"}, {id: "AZ", value: "AZ"}, {id: "AR", value: "AR"}, {id: "CA", value: "CA"}, {id: "CO", value: "CO"}, {id: "CT", value: "CT"}, {id: "DE", value: "DE"}, {id: "DC", value: "DC"}, {id: "FL", value: "FL"}, {id: "GA", value: "GA"}, {id: "HI", value: "HI"}, {id: "ID", value: "ID"}, {id: "IL", value: "IL"}, {id: "IN", value: "IN"}, {id: "IA", value: "IA"}, {id: "KS", value: "KS"}, {id: "KY", value: "KY"}, {id: "LA", value: "LA"}, {id: "ME", value: "ME"}, {id: "MD", value: "MD"}, {id: "MA", value: "MA"}, {id: "MI", value: "MI"}, {id: "MN", value: "MN"}, {id: "MS", value: "MS"}, {id: "MO", value: "MO"}, {id: "MT", value: "MT"}, {id: "NE", value: "NE"}, {id: "NV", value: "NV"}, {id: "NH", value: "NH"}, {id: "NJ", value: "NJ"}, {id: "NM", value: "NM"}, {id: "NY", value: "NY"}, {id: "NC", value: "NC"}, {id: "ND", value: "ND"}, {id: "OH", value: "OH"}, {id: "OK", value: "OK"}, {id: "OR", value: "OR"}, {id: "PA", value: "PA"}, {id: "RI", value: "RI"}, {id: "SC", value: "SC"}, {id: "SD", value: "SD"}, {id: "TN", value: "TN"}, {id: "TX", value: "TX"}, {id: "UT", value: "UT"}, {id: "VT", value: "VT"}, {id: "VA", value: "VA"}, {id: "WA", value: "WA"}, {id: "WV", value: "WV"}, {id: "WI", value: "WI"}, {id: "WY", value: "WY"}]


{/* (pckrObj.type == 'tire' && pckrObj.shown && ios) && 
<Picker
  style={{width: ViewportWidth, backgroundColor: '#fff', position: 'absolute', bottom:0, zIndex: 1 }}
  onValueChange={ ev => { if (!ev) return
    let tireLabels = this.state.pckrLabels
    tireLabels[pckrObj.index].tm =   tireModels.filter(({id})=>id==ev)[0].value
    let tireSizesFil = tireSizes.filter(s=>s.model_id==ev)
    this.setState({ pckrLabels: tireLabels, tireSel: ev, pckrObj: { type: 'size', index: pckrObj.index, shown: true }, tireSizesFil })
    this._updateFormval('models', ev, pckrObj.index)
  }}
  selectedValue={ tireSel }
>
  <Picker.Item label={ 'Select Tire Model' } value={ 0 } />
  {tireModels.map(model => {
    return <Picker.Item label={ model.value } value={ model.id } />
  })}
</Picker> }
{ (pckrObj.type == 'size' && pckrObj.shown && ios) && 
<Picker
style={{width: ViewportWidth, backgroundColor: '#fff', position: 'absolute', bottom:0, zIndex: 1 }}
onValueChange={ ev => { if (!ev) return            
  let tireLabels = this.state.pckrLabels
  tireLabels[pckrObj.index].sm = tireSizes.filter(({id})=>id==ev)[0].value
  this.setState({ pckrLabels: tireLabels, sizeSel: ev, pckrObj: { type: 'size', index: pckrObj.index, shown: false } })
  this._updateFormval('sizes', ev, pckrObj.index)
}}
selectedValue={ sizeSel }
>
<Picker.Item label={ 'Select Tire Size' } value={ 0 } />
{tireSizesFil.map(model => {
  if (model.value) {
    return <Picker.Item label={ model.value } value={ model.id } />
  }
})}
</Picker> */}


                      {/*<TirePicker tireModels={ tireModels } values={[ formVal.models[0], formVal.sizes[0] ]} tireSizes={ tireSizes } index={ 1 } tirePicked={ id => this._updateFormval('models', id, 0) } sizePicked={ id => this._updateFormval('sizes', id, 0) } />
                       { tire2Show && <TirePicker values={[ formVal.models[1], formVal.sizes[1] ]} tireModels={ tireModels } value={ formVal.models[0] } tireSizes={ tireSizes } index={ 2 } tirePicked={ id => this._updateFormval('models', id, 1) } sizePicked={ id => this._updateFormval('sizes', id, 1) } /> }*/}