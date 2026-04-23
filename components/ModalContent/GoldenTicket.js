import React from 'react';
import { 
  TouchableOpacity, 
  Platform, 
  StyleSheet, 
  Image,
  ScrollView,
  Dimensions,
  View,
} from 'react-native';
import Constants from 'expo-constants'
import { RebateHeader } from '../../components/Header'
import { ActivityIndicatorComp } from '../../components/ActivityIndicator'
import { FontAwesomeRegular, FontAwesomeSolid } from '../../components/FontAwesome'
import { ModalComponent } from '../../components/Modal'
import * as SecureStore from 'expo-secure-store'
import moment from 'moment'
import { xhr, _notifyH, _serialize } from '../../components/Helper';
import { InputField, RebateButton as Button } from '../../components/Earn/Form';
import { GoldenTicketFaq } from '../../components/ModalContent/GoldenTicketFaq';
import RenderHTML, { defaultSystemFonts } from 'react-native-render-html';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  AcuminProCondensed, 
  AcuminProCondensedBold,
  AcuminProCondensedLight,
  AcuminProCondensedSemiBold,
  AcuminProCondensedBlack
} from '../../components/StyledText';

const ios = Platform.OS == 'ios' ;
const autPopFld = [ 1, 2, 3, 4, 5, 9, 10, 16 ]
export class GoldenTicket extends React.Component {
  
  constructor(props) {
    super(props);
    this.state = {
      isLoading: true,
      formFields: [],
      formVals: {},
      modalContent: <View />,
      messages: {},
      showModal: false,
      termsAgr: false,
      terms: '',
      termsLabel: '',
      isChecked: false,
      successMes: '',
      showNext: false,
      storVal: '',
      expMsg: <View />,
      step: 0,
      checked: -1,
      goldenTicketId: '',
      checked: [],
      isProcessing: false
    };
  }

  componentDidMount = async () => { 
    xhr(Constants.expoConfig.extra.endpoints.goldenTicket, ({ scheduleEnd, scheduleMessage }) => {
      this.setState({ 
        isLoading: false, 
        expMsg: !(moment().diff(moment(scheduleEnd, 'MM/DD/YYYY'))<0) && <View style={{ width: '90%', alignSelf: 'center', marginTop: 20, marginBottom: 20 }}>
          <RenderHTML { ...DEFAULT_PROPS } source={{ html: '<span>' + scheduleMessage.replace(/<\/BR>/g, '<BR/><BR/>').replace(/<\/h1>/g, '</h1><BR/><BR/>') + '</span>' }} imagesMaxWidth={Dimensions.get('window').width} />
        </View>
      })
    }, {}, _serialize({ }), 'GET', null, null, true)
  }

  render() {
    const { checked, expMsg, formFields, formVals, messages, modalContent, showModal, showNext, step, successMes, termsAgr, termsLabel } = this.state

    return (
      <View style={{ flex: 1, backgroundColor: '#18191a' }}>{ this.state.isLoading && <ActivityIndicatorComp /> }
        <RebateHeader text={ 'GOLDEN TICKET' } leftAct={ ()=>!step?this.props.closeModal():this.setState({ step:0 }) } leftHidden={ false } rightHidden={ false } rightAct={ ()=>this.props.closeModal() } />
        {!step&&<ScrollView style={{ }} >
          <View style={{ width: '50%', alignSelf: 'center', justifyContent: 'center', marginTop: 75 }}>
            <View style={{ height: 110, width: 110, backgroundColor: '#121213', position: 'absolute', borderRadius: 55, alignSelf: 'center', top: -35 }}></View>
            <AcuminProCondensedSemiBold style={{ color: '#fff', fontSize: 21, letterSpacing: 4, textAlign: 'center' }}>GOLDEN TICKET SWEEPSTAKES</AcuminProCondensedSemiBold>
          </View>
          <View style={[{ padding: 10, marginTop: 50, width:'80%', alignSelf: 'center', borderRadius: 20 }, styles.boxShadow]}>
            <LinearGradient colors={['#202021', '#151617']} style={{ borderRadius: 20 }}>
            {expMsg?expMsg:<View>
              <View style={{ alignSelf:  'center', width: '90%' }}>
                <AcuminProCondensedSemiBold style={{ color: '#fff', fontSize: 21, letterSpacing: 3, textAlign: 'center', marginTop: 50 }}>ENTER YOUR CODE</AcuminProCondensedSemiBold>
                <AcuminProCondensed style={{ color: '#fff', fontSize: 16, letterSpacing: 1, textAlign: 'center', color: '#c3c3c3', marginTop: 15 }}>If you received a mailer from us, you are eligible to enter our golden ticket contest!</AcuminProCondensed>
              </View>
              <View style={{ width: '80%', alignSelf: 'center', marginTop: 20 }}>
                <InputField ref={ r=>this.goldenTicket=r } style={{ borderColor: '#fedb1b', borderWidth: 1, borderRadius: 20, backgroundColor: '#18191a', ...styles.boxShadow }} labelOffset={{ x0: 30, x1: 40 }}
                  nxtFocus={ () => this.goldenTicket.fieldRef.focus() } value={ '' } style2={{ left: 30, top: -5, color: '#fedb1b', fontSize: 20 }}
                  renderLeftAccessory={ ()=><View style={{ alignItems: 'center', justifyContent: 'center', height: '100%', paddingTop: ios?2.5:0 }}>
                      <View style={{ borderRightWidth: 1, borderRightColor: '#62571a', height: '60%', position: 'absolute', top: 7.5, left: 30 }}></View>
                      <FontAwesomeSolid name={ 'ticket-alt' } color={ '#fedb1b' } size={ 14 } style={{ marginTop: -5 }} />
                    </View>} onChangeText={ this._limitChars } />
              </View>
              <View style={{ width: '70%', alignSelf: 'center', display: showNext?'flex':'none' }}>
                <Button 
                  text={ <View style={{ flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center' }}>
                    <AcuminProCondensedSemiBold style={{ fontSize: 14, letterSpacing: 3, paddingTop: ios?5:0, textAlign: 'left', width: '72.5%' }}>NEXT STEP   </AcuminProCondensedSemiBold> 
                    <View style={[{ borderRadius: 20, backgroundColor: '#000', padding: 10, marginRight: 0, marginLeft: 0 }, styles.boxShadowBtn]}>
                      <FontAwesomeRegular style={{ color: '#fff' }} name={'arrow-right'} size={12}></FontAwesomeRegular>
                    </View>
                  </View>}
                  action={ this.generateForm }
                  style={{ backgroundColor: '#fff', height: 50, width: '100%', marginTop: 20}}
                />
              </View>
              <View style={{ borderTopWidth: 0.2, borderColor: '#545556', marginTop: 50, width: '90%', alignSelf: 'center', marginBottom: 50 }}>
                <TouchableOpacity onPress={()=>this.setState({ showModal: true, modalContent: <GoldenTicketFaq  />  })}>
                  <AcuminProCondensed style={{ color: '#868686', marginTop: 20, textAlign: 'center', fontSize: 11, letterSpacing: 1 }}>What's a golden ticket?</AcuminProCondensed>
                </TouchableOpacity>
              </View>
            </View>}
            </LinearGradient>
          </View>
        </ScrollView>}
        {step==1&&<ScrollView style={{ }} >
          <View style={[{ padding: 10, marginTop: 50, width:'80%', alignSelf: 'center', borderRadius: 20, marginBottom: 50 }, styles.boxShadow]}>
            <LinearGradient colors={['#202021', '#151617']} style={{ borderRadius: 20 }}>
              { formFields.map((f, i)=>(f.visibility == 'visible')&&<GoldenTicketPicker formField={ f } key={i} checked={ this.state.checked[i] } index={ i } picAct={ this._picAct } />) }
              <View style={{ width: '80%', alignSelf: 'center', marginBottom: 40 }}>
                <Button 
                  text={ <AcuminProCondensedSemiBold style={{ fontSize: 14, letterSpacing: 3, paddingTop: ios?5:0, textAlign: 'center', width: '100%' }}>SUBMIT MY ENTRY</AcuminProCondensedSemiBold> }
                  action={ ()=>this.setState({ showModal: true }) }
                  style={{ backgroundColor: '#fedb1b', height: 50, width: '100%', marginTop: 20, borderRadius: 20 }}
                />
              </View>
            </LinearGradient>
          </View>
        </ScrollView>}
        {step==2&&<ScrollView style={{ }} >
          <View style={[{ padding: 10, marginTop: 50, width:'80%', alignSelf: 'center', borderRadius: 20, paddingBottom: 40 }, styles.boxShadow]}>
            <LinearGradient colors={['#202021', '#151617']} style={{ borderRadius: 20, padding: 10, paddingBottom: 40 }}>
              <View style={{ }}>
                <Image source={require('../../assets/images/home-logo-3x-orig.png')} style={{ width: 40, height: 40, position: 'absolute', right: 5, top: 5 }} resizeMode={ 'contain' } />      
                <Image source={require('../../assets/images/thumbs-up.png')} style={{ width: 250, height: 250, alignSelf: 'center', marginTop: 20 }} resizeMode={ 'contain' } />
              </View>
              <View style={{ marginTop: 30 }}>
                <AcuminProCondensedSemiBold style={{ color: '#fff', fontSize: 22, textAlign: 'center', letterSpacing: 3 }}>WE HOPE YOU WIN!</AcuminProCondensedSemiBold>
              </View>
              <View style={{ borderTopWidth: 1, borderColor: '#545556', marginTop: 20, width: '90%', alignSelf: 'center', marginBottom: 30 }} />
              <View style={{ marginBottom: 20, width: '100%', alignItems: 'center' }}>
                <AcuminProCondensed style={{ color: '#c3c3c3', fontSize: 16, textAlign: 'center', letterSpacing: 0.5, width: '85%' }}>Winners will be notified via email & phone after contest ends.</AcuminProCondensed>
              </View>
            </LinearGradient>
          </View>
          <View style={{ width: '70%', alignSelf: 'center', marginBottom: 40, marginTop: 25 }}>
            <Button 
              text={ <AcuminProCondensedBold style={{ fontSize: 14, letterSpacing: 3, paddingTop: ios?5:0, textAlign: 'center', width: '100%', color:  '#fff' }}>BACK TO DASHBOARD</AcuminProCondensedBold> }
              action={ ()=>this.props.closeModal() }
              style={{ backgroundColor: 'transparent', height: 50, width: '100%', marginTop: 20, borderRadius: 20, borderWidth: 1, borderColor: '#fff' }}
            />
          </View>
        </ScrollView>}
        <ModalComponent type={ 1 } hideClose={ false } showModal={ showModal } closeModal={ ()=>this.setState({ showModal: false }) }>
          { modalContent }        
        </ModalComponent>
      </View> 
    )
  }

  navigate = (route, params) => {
    const { navigate } = this.props.navigation;
    navigate(route, params);
  }

  _limitChars = storVal => {
    switch (true) {
      case (storVal.length>10):
        alert('The maximum allowed characters is 10')
        this.goldenTicket.fieldRef.setValue(this.state.storVal)
        this.setState({ storVal: storVal.slice(0, 10), showNext: true })
        break;
      case (storVal.length==10):
        this.setState({ storVal: storVal.slice(0, 10), showNext: true })
        break;
      default:
        this.setState({ storVal: storVal.slice(0, 10), showNext: false })
    }
  }

  _processForm = async () => {
    const { checked, formVals, goldenTicketId, isProcessing } = this.state 
    let messages = {};
    
    formVals.input_1 = await SecureStore.getItemAsync("dealershipName")
    formVals.input_2 = await SecureStore.getItemAsync("city"),
    formVals.input_3 = await SecureStore.getItemAsync("phone")
    formVals.input_4 = await SecureStore.getItemAsync("dealerFirstName") + ' ' + await SecureStore.getItemAsync("dealerLastName")
    formVals.input_16 = await SecureStore.getItemAsync("state")
    formVals.input_5 = goldenTicketId
    formVals.input_27 = await SecureStore.getItemAsync("user_email")
    formVals.nonce = await SecureStore.getItemAsync("_wpnonce")
    formVals.uid = await SecureStore.getItemAsync("userid")
    formVals['input_10.1'] = 'I agree'
    checked.map(c=>formVals[c.field] = c.value)
    
    if (!isProcessing) {
      this.setState({ isLoading: true, messages: {}, successMes: '' })
      xhr(Constants.expoConfig.extra.endpoints.goldenTicket + '/submissions', r => {
        if (r.confirmation_message) {
          this.setState({ successMes: r.confirmation_message.replace(/(<([^>]+)>)/ig, '') })
        } else {
          Object.keys(r.validation_messages).map(m=>messages['input_'+m] = r.validation_messages[m])
          this.setState({ messages })
        }
        if (r.confirmation_message) {
          this.setState({ isLoading: false, isChecked: true, showModal: false, step: 2 })
          this.navigate('GoldenTicket3')
        } else {
          alert('There was a problem with your Golden Ticket submission, please try again later.')
          this.setState({ isLoading: false, showModal: false, step: 0 })
          this.navigate('GoldenTicket')
        }
        this.setState({ isProcessing: false })
      }, {}, _serialize(formVals), 'POST')
    }
    this.setState({ isProcessing: true })
  }

  generateForm = () => {
    let formVals = {}
    xhr(Constants.expoConfig.extra.endpoints.goldenTicket, ({fields}) => {
      let terms, termsLabel;
      let formFields = [];

      fields.map(f=>{
        formVals['input_'+f.id]=formVals['input_'+f.id]?formVals['input_'+f.id]:''
        switch (true) {
          case (f.type == 'checkbox'):
            if (f.type == 'checkbox') termsLabel = f.label
            break;
          case (f.type == 'section'):
            terms = f.description
            break;
        }
      })
      
      this.setState({
        termsLabel, isLoading: false, formVals, formFields: fields.filter(f=>!autPopFld.includes(f.id)),
        modalContent: <View style={{ flex: 1, backgroundColor: '#18191a', alignItems: 'center', justifyContent: 'center'  }}>
          <View style={{ width: '80%', height: '80%' }}>
            <ScrollView>
              <AcuminProCondensedBold style={{ color: '#fff', marginBottom: 20, fontSize: 18 }}>Terms and Agreement</AcuminProCondensedBold>
              <RenderHTML { ...DEFAULT_PROPS } source={{ html: terms }} imagesMaxWidth={Dimensions.get('window').width} />
            </ScrollView>
            <Button 
              text={ <View style={{ flexDirection: 'row' }}>
                  <AcuminProCondensedSemiBold style={{ fontSize: 16, letterSpacing: 2, paddingTop: ios ? 5 : 0 }}>AGREE</AcuminProCondensedSemiBold>
                </View> }
              action={ this._processForm }
              style={{ marginTop: 20 }}
            />
          </View>
        </View>,
        step: 1
      })
    }, {}, _serialize({ }), 'GET', null, null, true)

    this.setState({ goldenTicketId: this.state.storVal, isLoading: true })
  }

  _picAct = (index, i, value, id) => {
    const { checked } = this.state
    let newChecked = checked
    newChecked[index] = { index: i, value, field: 'input_'+id }
    this.setState({ checked: newChecked })
  }

}

export class GoldenTicketPicker extends React.Component {
  constructor(props) {
    super(props); 
    this.state = {
    };
  }

  render () {
    const { checked, index, picAct, formField } = this.props
    const { } = this.state
    
    return <View style={{ marginBottom:30 }}>        
      <View style={{ alignSelf:  'center', width: '100%', alignItems: 'center' }}>
        <AcuminProCondensed style={{ color: '#fff', fontSize: 18, letterSpacing: 0.5, textAlign: 'center', marginTop: 40, width: '80%' }}>{ formField.label }</AcuminProCondensed>
      </View>
      <View style={{ borderTopWidth: 1, borderColor: '#545556', marginTop: 30, width: '90%', alignSelf: 'center', marginBottom: 35 }} />
      <View style={{ }}>
        {!!formField.choices.length && formField.choices.map((item, i)=><View style={{ flexDirection: 'row', marginLeft: 50, marginBottom: 10 }}>
            <TouchableOpacity onPress={ ()=>picAct(index, i, item.value, formField.id) }  style={{ flexDirection: 'row', width: '100%' }}>
              <View style={{ height: 30, width: 30, backgroundColor: (checked && checked.index==i)?'#fff':'#2e3131', borderRadius: 15 }}></View>
              <AcuminProCondensedSemiBold style={{ color: '#fff', fontSize: 17.5, letterSpacing: 2, paddingTop: ios?7.5:2.5, marginLeft: 10 }}>{ item.value }</AcuminProCondensedSemiBold>
            </TouchableOpacity>
          </View>)}
          {!formField.choices.length && <View style={{ width: '80%', marginBottom: 10, alignSelf: 'center' }}>
            <InputField onChangeText={ value=>picAct(index, null, value, formField.id) } />
          </View>}
      </View>
    </View>
  }

  _androidPckr = () => {
    this.setState({
      showAndPckr: true
    }, this.androidPckrM.open)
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

const DEFAULT_PROPS = {
  tagsStyles: { 
    'h1': { fontFamily: 'acumin-pro-condensed-bold', letterSpacing: 1, marginBottom: 15, fontSize: 22, color: '#fff', width: '100%' },
    'h2': { fontFamily: 'acumin-pro-condensed-bold', letterSpacing: 1, marginBottom: 15, fontSize: 22, color: '#fff' },
    'p': { fontFamily: 'acumin-pro-condensed', letterSpacing: 1, marginBottom: 15, fontSize: 15, color: '#fff' },
    'a': { fontFamily: 'acumin-pro-condensed', letterSpacing: 1, marginBottom: 15, fontSize: 15, color: '#fff' },
    'span': { fontFamily: 'acumin-pro-condensed', letterSpacing: 1, fontSize: 18, color: '#fff' },
    'strong': { fontFamily: 'acumin-pro-condensed-bold', letterSpacing: 1, marginBottom: 15, fontSize: 15, color: '#fff' },
    'li': { fontFamily: 'acumin-pro-condensed-bold', letterSpacing: 1, marginBottom: 15, fontSize: 15, color: '#fff' }
  },
  classesStyles: {
    'faq': { fontFamily: 'acumin-pro-condensed', letterSpacing: 0.5, fontSize: 16, marginRight: 5 },
    'ul2': { marginTop: 20 }
  },
  contentWidth: Dimensions.get('window').width,
  systemFonts: [ ...defaultSystemFonts, 'acumin-pro-condensed', 'acumin-pro-condensed-bold' ],
  //onLinkPress: (evt, href) => Linking.openURL(href),
};