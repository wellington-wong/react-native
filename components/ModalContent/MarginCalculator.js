import React from 'react';
import { 
  Platform, 
  StyleSheet, 
  ScrollView,
  Dimensions,
  View,
} from 'react-native';
import { RebateHeader } from '../../components/Header'
import { ActivityIndicatorComp } from '../../components/ActivityIndicator'
import { FontAwesome, FontAwesomeSolid } from '../../components/FontAwesome'
import { ModalComponent } from '../../components/Modal'
import { _notifyH, _serialize, xhr, _getTireModelsSizesMarg, _getTire } from '../../components/Helper';
import { FormProcess, InputField, TextAreaField, RebateButton as Button, SelectField, StepsLabel2, TirePicker2, TirePicker4 } from '../../components/Earn/Form';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  AcuminProCondensed, 
  AcuminProCondensedBold,
  AcuminProCondensedLight,
  AcuminProCondensedSemiBold,
  AcuminProCondensedBlack
} from '../../components/StyledText';
import { TextField } from 'react-native-material-textfield';

const { width: ViewportWidth, height: ViewportHeight } = Dimensions.get('window');
const ios = Platform.OS == 'ios' ;
export class MarginCalculator extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      pckrLabels: this.pckrLabelsDef(),
      tireModels: [],
      tireSizes: [],
      isLoading: true,
      showTSel: false,
      showBorder: true,
      showClr: false,
      cost: '0.00',
      map: 0,
      margin: 0,
      shwEntCst: true,
      step2: true
    };
  }

  pckrLabelsDef = () => [ { tm: 'PICK A TIRE', sm: '' } ]

  componentDidMount = async () => {
    const { routes } = this.state
    _getTireModelsSizesMarg(data=>this.setState(data))
  }

  render() {
    const { cost, isLoading, margin, modalContent, mcycFil, mcycFilSel, pckrLabels, showBorder, showClr, 
      showTSel, shwEntCst, step2, tiresList, tireModels, tireSizes } = this.state
    const FirstRoute = () => <View style={[ styles.container, { backgroundColor: '#ff4081' } ]} />;
    const SecondRoute = () => <View style={[ styles.container, { backgroundColor: '#673ab7' } ]} />;
    
    return (
      <View style={{ flex: 1, backgroundColor: shwEntCst?'#0e0f0f':'#18191a' }}>{ this.state.isLoading && <ActivityIndicatorComp /> }
        <RebateHeader text={ 'MARGIN CALCULATOR' } leftAct={ this.props.closeModal } rightHidden={ false } rightAct={ this.props.closeModal } />
        { this.state.isLoading && <View style={{ height: '100%', width: '100%', position: 'absolute', zIndex: 9999 }}></View> }
        <ScrollView>
          <View style={{ backgroundColor: '#18191a' }}>
            <View style={{ height: 100, justifyContent: 'center' }}>
              <AcuminProCondensedSemiBold style={{ color: '#fff', textAlign: 'center', letterSpacing: 3, marginTop: 10, fontSize: 18 }}>SELECT A TIRE TO VIEW</AcuminProCondensedSemiBold>
              <AcuminProCondensedSemiBold style={{ color: '#fff', textAlign: 'center', letterSpacing: 3, fontSize: 18 }}>YOUR MARGINS</AcuminProCondensedSemiBold>
            </View>
            <View style={[{ alignSelf: 'center', width: '85%', paddingTop: 10, paddingBottom: 10, alignItems: 'center', marginTop: -5, backgroundColor: '#1b1c1d', borderRadius: 25 }, styles.boxShadow ]}>
              <View style={[{ marginBottom: shwEntCst?25:0, backgroundColor: '#18191a', borderRadius: 20, padding: 15, width: '100%' }, styles.boxShadow]}>
                <TirePicker2 labelCol={ '#fff' } andPckr={ this._andPckr } pckrLabels={ pckrLabels[0] } pckrClr={ () => this._clearPckr(0) } 
                  btnStyle={{ height: 60, margin:0, width: '100%' }} tireModels={ tireModels } tireSizes={ tireSizes } index={0} showClr={ showClr } 
                  borderColor={ '#fedb1b' } style={{ width: '100%' }} touchableStyle={{ padding: 0 }} ionSize={ 25}
                  showPicker={ ()=>this.setState({ showTSel: true, tSelIn: 0, tireModErr: '' }) } showBorder={ showBorder } pckrLabelsStyle={{ paddingTop: ios?5:2.5, fontSize: 15 }} />
              </View>
              <InputField style={{ alignSelf: 'center', width: '90%', display: shwEntCst?'flex':'none', height: 60, marginTop: -5 }} placeholder="ENTER YOUR COST" style2={{ left: 30, paddingRight: 30 }} 
                baseColor={ '#fff' } labelOffset={{ x0: 30, x1: 40, y0: 5 }} keyboardType={ 'numeric' } ref={ r=>this.costInp=r }
                onChangeText={ this._setCost }
                renderLeftAccessory={ ()=><View style={{ alignItems: 'center', justifyContent: 'center', height: '100%', paddingTop: ios?2.5:0 }}>
                    <View style={{ borderRightWidth: 0.5, borderRightColor: '#838585', width: 1, height: '100%', position: 'absolute', top: -1, left: 25 }}></View>
                    <AcuminProCondensedSemiBold style={{ color: '#fff', fontSize: 18, left: 5 }}>$</AcuminProCondensedSemiBold>
                  </View>} />
            </View>
            <View style={{ width: '90%', alignSelf: 'center', marginTop: 10, display: shwEntCst?'flex':'none' }}>
              <View style={{ width: '75%', alignSelf: 'center', paddingBottom: 50 }}>
                <Button 
                  text={ <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
                    <AcuminProCondensedSemiBold style={{ fontSize: 15.5, letterSpacing: 3, paddingTop: ios?5:0, textAlign: 'left' }}>CALCULATE MARGINS   </AcuminProCondensedSemiBold>
                    <View style={[{ alignItems: 'center', justifyContent: 'center', width: 30, height: 30, borderRadius: 50, backgroundColor: '#000', marginRight: -20 }, styles.boxShadowBtn]}>
                      <FontAwesome style={{ color: '#fff' }} name={'arrow-right'} size={12}></FontAwesome></View>
                    </View> }
                  action={ this._calculateMargin }
                  style={{ backgroundColor: '#fff', height: 55, width: '100%', marginTop: 20 }}
                />  
              </View>
            </View>
          </View>
          <View style={{ width: '90%', alignSelf: 'center', marginTop: 35, marginBottom: 50, display: step2?'flex':'none' }}>
            <StepsLabel2 number={ 2 } text1={ 'YOUR MARGINS' } lineStyle={{ width: '200%', left: '-100%' }} 
              lineBgStyle={{ width: '60%', left: 0 }} bgColor={ '#0e0f0f' } circleStyle={{ height: 11, width: 11 }} />
            <View style={{ width: '100%', alignItems: 'center', marginTop: 25, height: 150 }}>
              <View style={{ width: '100%', alignSelf: 'center', flexDirection: 'row' }}>
                {[['YOUR COST', this.state.cost], ['MAP PRICE', this.state.map], ['GROSS MARGINS', margin]].map((item, index)=>
                  <LinearGradient key={ 0 } key={ index } colors={['#202021', '#151617']} start={[0, 1]} end={[1, 0]}
                    style={[{ borderRadius: 15, margin: 5, width: '30%', height: 95 }, styles.boxShadow2]}>
                      <View style={{ backgroundColor: '#030303', padding: 10, paddingBottom: ios?10:20, borderRadius: 15, width: '90%', alignSelf: 'center', margin: 5 }}>
                        <AcuminProCondensedSemiBold numberOfLines={ 1 } style={{ letterSpacing: 1, color: index==2?'#21e7b6':'#fff', textAlign: 'center', fontSize: 22.5, paddingTop: ios?10:0 }}>{ index==2?'':'$' }{ item[1] }{ index==2?'%':'' }</AcuminProCondensedSemiBold>
                      </View>
                      <AcuminProCondensed style={{ letterSpacing: 1, color: '#878787', bottom: 7.5, position: 'absolute', textAlign: 'center', width: '100%', fontSize: 13 }}>{ item[0] }</AcuminProCondensed>
                  </LinearGradient>
                )}
              </View>
            </View>
            {/*<View style={{ width: '100%', alignItems: 'center', marginTop: 25, height: 150 }}>
              <View style={{ width: '90%', alignSelf: 'center', flexDirection: 'row' }}>
                {[['YOUR COST', this.state.cost], ['MAP PRICE', this.state.map], ['GROSS MARGINS', margin]].map((item, index)=>
                  <View key={ index } style={[ { height: 90, width: '30%', backgroundColor: '#202122', margin: 5, borderRadius: 15 }, styles.boxShadow2 ]}>
                    <View style={{ backgroundColor: '#030303', padding: 10, borderRadius: 15, width: '90%', alignSelf: 'center', margin: 5 }}>
                      <AcuminProCondensedSemiBold numberOfLines={ 1 } style={{ letterSpacing: 1, color: index==2?'#21e7b6':'#fff', textAlign: 'center', fontSize: 20, paddingTop: ios?5:0 }}>{ index==2?'':'$' }{ item[1] }{ index==2?'%':'' }</AcuminProCondensedSemiBold>
                    </View>
                    <AcuminProCondensed style={{ letterSpacing: 1, color: '#878787', bottom: 7.5, position: 'absolute', textAlign: 'center', width: '100%', fontSize: 13 }}>{ item[0] }</AcuminProCondensed>
                  </View>
                )}
              </View>  
            </View>*/}
          </View>
        </ScrollView>
        <ModalComponent type={ 2 } hideClose={ true } showModal={ showTSel }>
          { isLoading && <ActivityIndicatorComp color={ '#000' } /> }
          <TirePicker4 isLoading={ bool=>this.setState({ isLoading: bool })} selected={{ model: 0, size: 0 }} tireModels={ tireModels } tSelDon={ this._closeTSel } tireSizes={ tireSizes } index={ 0 } closeTSel={ this._closeTSel } />
        </ModalComponent>
      </View> 
    )
  }
  
  navigate = (route, params) => {
    const { navigate } = this.props.navigation;
    navigate(route, params);
  }

  _closeTSel = ({ model, size, index }) => {
    const { tireModels, tireSizes } = this.state
    
    this.setState({ showTSel: false })
    if (model && size) {
      let tireLabels = this.state.pckrLabels
      tireLabels[index].tm = tireModels.filter(({id})=>id==model.id)[0].value
      tireLabels[index].sm = tireSizes.filter(({id})=>id==size.id)[0].value
      this.setState({ pckrLabels: tireLabels, tireSel: model.id, sizeSel: size.id, shwEntCst: true, 
        map: size.map_price, showClr: true })
    } else { return }
    _getTire(model.value, ({ sizes })=>{
      //let size = sizes.find(s=>console.log(s))
      console.log(size)
    })
  }

  _clearPckr = i => {
    const { pckrLabels } = this.state
    this.setState({
      pckrLabels: [{ tm: 'PICK TIRE', sm: '' }], 
      tireModErr: '',
      showBorder: false,
      showClr: false
    }); 
  }

  _calculateMargin = () => {
    let cost = this.costInp.fieldRef.value()
    if (parseFloat(cost)>this.state.map) return alert('Cost is higher than map price')
    if (!parseFloat(cost)) return
    this.setState({
      //map: (parseFloat(cost)*.7).toFixed(2)
      margin: (100-(cost/this.state.map)*100).toFixed(2),
      step2: true
    })
  }

  _setCost = cost => {
    let newCost
    if (!parseFloat(cost)) { 
      newCost = '0.00' 
    } else {      
      newCost = parseFloat(cost).toFixed(2)
    }
    this.setState({
      cost: newCost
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
  catHeadr: {
    color: '#fff',
    fontSize: 18,
    padding: 10,
    margin: 20,
    marginTop: 10,
    marginBottom: 0,
  },
  selectedTabTextStyle: {
    color: '#000',
    letterSpacing: 2,
    height: 15,
    lineHeight: (Platform.OS == 'android' ? 15 : 20)
  },
  label: {
    color: '#fff',
    letterSpacing: 2,
    height: 15,
    lineHeight: (Platform.OS == 'android' ? 15 : 20)
  },
  boxShadow: {
    shadowColor: '#000', 
    shadowRadius: 10, 
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 10 }
  },
  boxShadow2: {
    shadowColor: '#000', 
    shadowRadius: 5, 
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 10 }
  },
  boxShadowBtn: {
    shadowColor: '#000', 
    shadowRadius: 7.5, 
    shadowOpacity: 0.75,
    shadowOffset: { width: 5, height: 10 }
  },
});
