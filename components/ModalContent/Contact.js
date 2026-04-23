import React from 'react';
import { 
  TouchableOpacity, 
  Platform, 
  StyleSheet, 
  Image,
  ScrollView,
  Dimensions,
  View,
  Linking
} from 'react-native';
import Constants from 'expo-constants'
import { RebateHeader } from '../../components/Header'
import { ActivityIndicatorComp } from '../../components/ActivityIndicator'
import { FontAwesome, FontAwesomeSolid } from '../../components/FontAwesome'
import { ModalComponent } from '../../components/Modal'
import * as SecureStore from 'expo-secure-store'
import { xhr, _notifyH, _serialize } from '../../components/Helper';
import { TextAreaField, RebateButton as Button } from '../../components/Earn/Form';
import { 
  AcuminProCondensed, 
  AcuminProCondensedBold,
  AcuminProCondensedLight,
  AcuminProCondensedSemiBold,
  AcuminProCondensedBlack
} from '../../components/StyledText';

const { width: ViewportWidth, height: ViewportHeight } = Dimensions.get('window');
const ios = Platform.OS == 'ios' ;
export class Contact extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isLoading: true,
      formVals: {},
      modalContent: <View />,
      successMes: '',
      messages: {},
      formFields: [],
      rep: {},
      inpSze: 12.5
    };
  }

  componentDidMount = async () => {
    let state = await SecureStore.getItemAsync("state")
    //console.log(JSON.stringify(salesRep));
    //console.log(rep, state)
    
    let rep = {};
    let formVals = {
      input_1: await SecureStore.getItemAsync("dealershipName"),
      input_11: state,
      input_10: await SecureStore.getItemAsync("country"),
      input_6: await SecureStore.getItemAsync("user_email"),      
      input_5: await SecureStore.getItemAsync("dealerFirstName"), // contact first name
      input_2: await SecureStore.getItemAsync("dealerLastName"), // contact last name
      //input_5: rep.contact.name.split(' ')[0], // contact first name
      //input_2: rep.contact.name.split(' ')[1], // contact last name
      input_7: await SecureStore.getItemAsync("phone")?await SecureStore.getItemAsync("phone"):'0000000000', // phone
      //input_13: rep.contact.email, // phone
      /*input_12: '', // province/territory
      input_8: '', // question*/
    }
    //Object.values(salesRep).map(item=>console.log(item.states.length))
    xhr(Constants.expoConfig.extra.endpoints.reps, reps => {
      rep = Object.values(reps).filter(r=>(r.us_states.split(', ').concat(r.ca_provinces.split(', '))).includes(state?state:'FL'))[0]
      //rep = Object.values(salesRep).filter(s=>s.statesAbbr.includes(state?state:'FL'))[0]
      formVals.input_13 = rep.rep_email;
      //console.log(formVals.input_13)
      this.setState({ rep });
    }, {}, null, 'GET', { name: 'x-from', value: 'dppapp' })

    formVals.input_13 = rep.rep_email;

    xhr(Constants.expoConfig.extra.endpoints.contact, r => {
      r.fields.map(({id})=>formVals['input_'+id]=formVals['input_'+id]?formVals['input_'+id]:'')
      this.setState({
        formFields: r.fields,
        isLoading: false,
        formVals: { ...this.state.formVals, ...formVals },
      }/*, ()=>console.log('this.state.formVals', this.state.formVals)*/)
    }, {}, _serialize({ }), 'GET', null, null, true)
  }

  render() {
    const { formFields, inpSze, modalContent, rep, successMes } = this.state

    return (
      <View style={{ flex: 1, backgroundColor: '#18191a' }}>{ this.state.isLoading && <ActivityIndicatorComp /> }
        <RebateHeader text={ 'CONTACT' } leftAct={ this.props.closeModal } rightHidden={ false } rightAct={ this.props.closeModal } />
        <ScrollView style={{ }} >
          <View style={{ height: 500 }}>
            <Image source={require('../../assets/images/contact-bg.jpg')} style={{ width: '100%', height: '100%', position: 'absolute' }} />
            <View style={[{}, styles.boxShadow ]}>
              <Image source={require('../../assets/images/blank-user.jpg')} style={[{ width: 125, height:125, alignSelf: 'center', marginTop: 30, borderRadius: 62.5 }]} resizeMode={ 'contain' } />
              {/*<Image source={require('../../assets/images/rep-photo.png')} style={[{ width: 125, height:125, alignSelf: 'center', marginTop: 30 }]} resizeMode={ 'contain' } />*/}
            </View>
          </View>
          <View style={{ width: '90%', alignSelf: 'center', marginBottom: 100, marginTop: -340 }}>
            <View style={{ marginTop: 20 }}>
              <AcuminProCondensedSemiBold style={{ color: '#fff', textAlign: 'center', fontSize: 18, letterSpacing: 3 }}>TALK TO YOUR ______ REP,</AcuminProCondensedSemiBold>
              <AcuminProCondensedSemiBold style={{ color: '#fedb1b', textAlign: 'center', fontSize: 32.5, letterSpacing: 5, marginTop: 5 }}>{ rep.rep_name?rep.rep_name.toUpperCase():'' }</AcuminProCondensedSemiBold>
            </View>
            <View style={{ borderTopWidth: 1, borderColor: '#545556', marginTop: 5, width: '70%', alignSelf: 'center', marginBottom: 20 }} />
            <View style={{ flexDirection: 'row', alignItems: 'center', alignSelf: 'center' }}>
              {/*<View style={{ backgroundColor: '#101011', width: '30%', alignItems: 'center', height: 60, justifyContent: 'center', borderRadius: 20 }}>
                <TouchableOpacity onPress={ ()=>Linking.openURL('tel:' + (rep.contact?rep.contact.tel:'')) } hitSlop={{ top: 20, left: 30, right: 30, bottom: 20 }}>
                  <FontAwesome style={{ transform: [{rotateY: '180deg'}], height: 30, width: 30 }} size={ 25 } name={ 'phone' } color={ '#fff' }></FontAwesome>
                </TouchableOpacity>
              </View>
    <View style={{ backgroundColor: '#474748', marginTop: 15, width: 1, height: '85%', alignSelf: 'center', margin: '5%', marginBottom: 15 }} />*/}
              <View style={{ backgroundColor: '#101011', width: '30%', alignItems: 'center', height: 60, justifyContent: 'center', borderRadius: 20 }}>
                <TouchableOpacity onPress={ ()=>Linking.openURL('mailto:'+ (rep.rep_email?rep.rep_email:'')) } hitSlop={{ top: 20, left: 30, right: 30, bottom: 20 }}>
                  <FontAwesome style={{ height: 30, width: 30 }} size={ 25 } name={ 'envelope' } color={ '#fff' }></FontAwesome>
                </TouchableOpacity>
              </View>
            </View>
            <View style={{ marginTop: 20, width: '90%', alignSelf: 'center' }}>
              <TextAreaField 
                placeholder={ 'SEND ' + (rep.rep_name?rep.rep_name.split(' ')[0].toUpperCase():'') + ' A QUESTION/COMMENT:' } ref={r=>this.message=r}
                renderLeftAccessory={ <FontAwesome size={ 20 } name={"chat"} style={{ color: '#fff' }} /> }
                style={{ height: 160, backgroundColor: '#2a2d2e', paddingRight: 55, width: '100%', borderWidth: 1, borderColor: '#077' }} style2={{ left: 39, height: ios?220:120, top: 12.5, fontSize: 15 }} fontSize={ 12.5 }
                labelOffset={ios?{ y0: -10, y1: -10, x0: 39, x1: 39 }:{ y0: -10, y1: -10, x0: 39, x1: 39 }} labelTextStyle={{ letterSpacing: 1 }} borderColor={ 'transparent' }
              />
              <View style={{ height: '80%', width: 50, position: 'absolute', borderRightWidth: 1, borderColor: '#616364', top: 15 }}>
                <FontAwesome name="comments" size={ 20 } style={{ color: '#fff', top: 10, left: 17.5 }} />
              </View>
            </View>
            <View style={{ marginTop: 0, width: '80%', alignSelf: 'center', marginBottom: 150 }}>
              <Button 
                text={ <View style={{ flexDirection: 'row' }}>
                    <AcuminProCondensedSemiBold style={{ fontSize: 15, letterSpacing: 2, paddingTop: ios ? 5 : 0 }}>CONTACT { rep.rep_name?rep.rep_name.split(' ')[0].toUpperCase():'' }</AcuminProCondensedSemiBold>
                  </View> }
                action={ this._processForm }
                style={{ marginTop: 10, backgroundColor: '#fcfcfc', height: 50 }}
              />
            </View>
            {/*<View style={{ marginTop: 20 }}>
              <AcuminProCondensed style={{ color: '#fff', fontSize: 18 }}>
                Have a question about what it takes to be a ______ Pro Dealer? Complete the form below and we’ll 
                reach out to help answer your question. Thanks for your interest in the ______ Pro Dealer program!
              </AcuminProCondensed>
            </View>
            <View style={{ marginTop: 20 }}>
              <FormProcess ref={r=>this.formProc=r} messages={ this.state.messages } 
              fields={ formFields } values={ this.state.formVals } updateFormVal={ this._updateFormVal } />
            </View>
            <AcuminProCondensedSemiBold style={{ color: '#21e7b6', textAlign: 'center', marginTop: 10 }}>{ successMes }</AcuminProCondensedSemiBold>
            <Button 
              text={ <View style={{ flexDirection: 'row' }}>
                  <AcuminProCondensedSemiBold style={{ fontSize: 16, letterSpacing: 2, paddingTop: ios ? 5 : 0 }}>SUBMIT</AcuminProCondensedSemiBold>
                </View> }
              action={ this._processForm }
              style={{ marginTop: 10 }}
            />*/}
          </View>
        </ScrollView>
        <ModalComponent type={ 1 } hideClose={ true } showModal={ false }>
          { modalContent }
        </ModalComponent>
      </View>
    )
  }

  _processForm = () => {
    const { formVals, rep } = this.state 
    let messages = {}
    formVals.input_8 = this.message.fieldRef.value()
    formVals.input_10 = formVals.input_10?formVals.input_10:'USA'
    formVals.input_11 = formVals.input_11?formVals.input_11:'FL'
    formVals.input_13 = rep.rep_email;
    
    if (!formVals.input_8) return alert('Please input your question/comment')
    //Object.keys(formVals).map(v=>formVals[v]=this.formProc[v].fieldRef.value())
    //if (formVals.input_7.length != 10 || Number.isInteger(formVals.input_7)) return this.setState({ messages: { input_7: 'The phone number is invalid'} })
    this.setState({ isLoading: true, messages: {}, successMes: '' })
    xhr(Constants.expoConfig.extra.endpoints.contact + '/submissions', r => {
      if (!r.validation_messages) {
        this.setState({ successMes: 'The contact form submission was successful.' })
        alert('The message to your sales rep was sent successfully.')
      } else {
        _notifyH( formVals.input_1 + ' ' + formVals.input_6 + ' - contact - ' + JSON.stringify(r), {})
        Object.keys(r.validation_messages).map(m=>messages['input_'+m] = r.validation_messages[m])
        alert('There was an error sending your message, please try again later.')
        this.setState({ messages })
      }
      this.setState({ isLoading: false })
    }, {}, _serialize(formVals), 'POST')
  }

  _updateFormVal = ({ id, val }) => {
    const { formVals } = this.state
    this.setState({
      formVals: { ...this.state.formVals, [id]: val }
    }, ()=>console.log(this.state.formVals))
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
  boxShadow: {
    shadowColor: '#000', 
    shadowRadius: 10, 
    shadowOpacity: 1.0,
    shadowOffset: { width: 0, height: 10 }
  },
});
 
//https://______prodealer.com/wp-content/themes/______-portal/functions/reps.csv
//JSON -> {"rep1":{"contact":{"name":"Misty Johnson","pos":"Regional Sales Manager","tel":"916.705.6076","email":"mjohnson@______motorcycletires.com"},"statesAbbr":["AK","WA","OR","ID","NV","UT","CA","AZ","HI","AB","BC","MB","NB","NL","NS","NT","NU","ON","PE","QC","SK","YT"]},"rep2":{"contact":{"name":"Dwayne Yeary","pos":"Regional Sales Manager","tel":"317.658.7276","email":"dyeary@______motorcycletires.com"},"statesAbbr":["WI","MI","IL","IN","OH","KY","MN"]},"rep3":{"contact":{"name":"Nick Kapfer","pos":"Regional Sales Manager","tel":"573.415.7330","email":"nkapfer@______motorcycletires.com"},"statesAbbr":["ND","SD","WY","NE","IA","CO","KS","MO","OK","AR","NM","TX","MT"]},"rep4":{"contact":{"name":"Wade Buffington","pos":"Regional Sales Manager","tel":"678.340.1869","email":"wbuffington@______motorcycletires.com"},"statesAbbr":["TN","NC","MS","AL","GA","SC","LA","FL","DC"]},"rep5":{"contact":{"name":"Jeff Botsford","pos":"","tel":"","email":"jbotsford@______motorcycletires.com"},"statesAbbr":["CT","DE","MA","MD","ME","NH","NJ","NY","PA","RI","VA","VT","WV"]}}
const salesRep = {
  rep1: {
    contact: { name: 'Misty Johnson', pos: 'Regional Sales Manager', tel: '916.705.6076', email: 'mjohnson@______motorcycletires.com' },
    statesAbbr: [ "AK", "WA", "OR", "ID", "NV", "UT", "CA", "AZ", "HI", "AB", "BC", "MB", "NB", "NL", "NS", "NT", "NU", "ON", "PE", "QC", "SK", "YT" ]
  },
  rep2: {
    contact: { name: 'Dwayne Yeary', pos: 'Regional Sales Manager', tel: '317.658.7276', email: 'dyeary@______motorcycletires.com' },
    statesAbbr: [ "WI", "MI", "IL", "IN", "OH", "KY", "MN" ]
  },
  rep3: {
    contact: { name: 'Nick Kapfer', pos: 'Regional Sales Manager', tel: '573.415.7330', email: 'nkapfer@______motorcycletires.com' },
    statesAbbr: [ "ND", "SD", "WY", "NE", "IA", "CO", "KS", "MO", "OK", "AR", "NM", "TX", "MT" ]
  },
  rep4: {
    contact: { name: 'Wade Buffington', pos: 'Regional Sales Manager', tel: '678.340.1869', email: 'wbuffington@______motorcycletires.com' },
    statesAbbr: [ "TN", "NC", "MS", "AL", "GA", "SC", "LA", "FL", "DC" ]
  },
  rep5: {
    contact: { name: 'Jeff Botsford', pos: '', tel: '', email: 'jbotsford@______motorcycletires.com' },
    statesAbbr: [ "CT", "DE", "MA", "MD", "ME", "NH", "NJ", "NY", "PA", "RI", "VA", "VT", "WV" ]
  }
  
  /*  contact: { name: 'Misty Johnson', pos: 'Regional Sales Manager', tel: '916.705.6076', email: 'mjohnson@______motorcycletires.com' },
    states: [ 'Alaska', 'Hawaii', 'Washington', 'Oregon', 'California', 'Nevada', 'Idaho', 'Montana', 'Utah', 'Arizona' ],
    statesAbbr: [ 'AK', 'HI', 'WA', 'OR', 'CA', 'NV', 'ID', 'MT', 'UT', 'AZ' ]
    //statesAbbr: [ 'TN', 'AL', 'GA', 'FL', 'NC', 'SC' ]
  },
  northeast: {
    contact: { name: 'Dwayne Yeary', pos: 'Regional Sales Manager', tel: '317.658.7276', email: 'dyeary@______motorcycletires.com' },
    states: [ 'Wisconsin', 'Illinois', 'Michigan', 'Indiana', 'Kentucky', 'Ohio', 'Pennsylvania', 'New York', 'Vermont', 'Maine', 'New Hampshire', 'Massachusetts', 'Rhode Island', 'Connecticut', 'New Jersey' ],
    statesAbbr: [ 'WI', 'IL', 'MI', 'IN', 'KY', 'OH', 'PA', 'NY', 'VT', 'ME', 'NH', 'MA', 'RI', 'CT', 'NJ' ]
    //statesAbbr: [ 'ME', 'VT', 'NH', 'NY', 'MA', 'RI', 'CT', 'PA', 'NJ', 'DE', 'MD', 'VA' ]
  },
  midwest: {
    contact: { name: 'Nick Kapfer', pos: 'Regional Sales Manager', tel: '573.415.7330', email: 'nkapfer@______motorcycletires.com' },
    states: [ 'Wyoming', 'Colorado', 'New Mexico', 'North Dakota', 'South Dakota', 'Nebraska', 'Kansas', 'Oklahoma', 'Texas', 'Minnesota', 'Iowa', 'Missouri', 'Arkansas' ],
    statesAbbr: [ 'WY', 'CO', 'NM', 'ND', 'SD', 'NE', 'KS', 'OK', 'TX', 'MN', 'IA', 'MO', 'AR' ]
  },
  southeast: {
    contact: { name: 'Wade Buffington', pos: 'Regional Sales Manager', tel: '678.340.1869', email: 'wbuffington@______motorcycletires.com' },
    states: [ 'Louisiana', 'Mississippi', 'Tennessee', 'Alabama', 'Georgia', 'Florida', 'West Virginia', 'Virginia', 'North Carolina', 'South Carolina', 'Delaware', 'Maryland' ],
    statesAbbr: [ 'LA', 'MS', 'TN', 'AL', 'GA', 'FL', 'WV', 'VA', 'NC', 'SC', 'DE', 'MD' ]
  },  
  northwest: {
    contact: { name: 'Misty Johnson', pos: 'Regional Sales Manager', tel: '916.705.6076', email: 'mjohnson@______motorcycletires.com' },
    states: [ 'Alaska', 'Washington', 'Idaho', 'Montana', 'Oregon' ],
    statesAbbr: [ 'AK', 'WA', 'ID', 'MT', 'OR' ]
  },
  great_lakes: {
    contact: { name: 'Dwayne Yeary', pos: 'Regional Sales Manager', tel: '317.658.7276', email: 'dyeary@______motorcycletires.com' },
    states: [ 'Minnesota', 'Wisconsin', 'Illinois', 'Indiana', 'Michigan', 'Ohio', 'Kentucky', 'West Virginia' ],
    statesAbbr: [ 'MN', 'WI', 'IL', 'IN', 'MI', 'OH', 'KY', 'WV' ]
  },
  southwest: {
    contact: { name: 'Brent Durfee', pos: 'Sr. Regional Sales Manager', tel: '714.225.7819', email: 'bdurfee@______motorcycletires.com' },
    states: [ 'Hawaii', 'California', 'Nevada', 'Arizona', 'Utah', 'Wyoming', 'Colorado', 'New Mexico', 'North Dakota', 'South Dakota' ],
    statesAbbr: [ 'HI', 'CA', 'NV', 'AZ', 'UT', 'WY', 'CO', 'NM', 'ND', 'SD' ]
  }*/
}