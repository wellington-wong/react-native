import React from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  Platform,
  View,
  Animated,
  Easing,
  ScrollView
} from 'react-native';
import { FontAwesome, FontAwesomeSolid } from '../../components/FontAwesome';
import { PieChart } from 'react-native-svg-charts'
import { 
  AcuminProCondensed, 
  AcuminProCondensedBold,
  AcuminProCondensedLight,
  AcuminProCondensedSemiBold,
  AcuminProCondensedBlack
} from '../../components/StyledText';
import moment from 'moment';
import ImageView from 'react-native-image-viewing';

const ios = Platform.OS == 'ios' ;
const pdfExt = ['pdf', 'PDF'];
export class Rebates extends React.Component {
  constructor(props) {
    super(props); 
    this.state = {
    };
  }

  render () {
    const { rebates } = this.props;
    if (rebates.length) {
      return rebates.map(rebate => 
        <TouchableOpacity onPress={ ev => this.props.pendingAct(rebate) } key={ rebate.id+rebate.invoice+rebate.rebate_code }>
          <View style={{ marginBottom: 5, flexDirection: 'row', backgroundColor: '#18191a', paddingLeft: 15, height: 60 }}>      
            <View style={{ justifyContent: 'center', paddingTop: 5, width: '15%' }}>
              <AcuminProCondensed style={{ color: '#858585', letterSpacing: 0.5 }}>{ moment(rebate.date).format('MM/DD/YY') }</AcuminProCondensed>
              <AcuminProCondensed style={{ color: '#5c5c5c', letterSpacing: 0.5 }}>{ rebate.rebate_code }</AcuminProCondensed>
            </View> 
            <View style={{ marginLeft: 25, justifyContent: 'center', paddingTop: 5, width: '40%' }}>
              <AcuminProCondensed style={{ color: 'rgba(255, 255, 255, 1)', fontSize: 17, letterSpacing: 0.5 }}>{ rebate.first_name + ' ' + rebate.last_name }</AcuminProCondensed>
              <AcuminProCondensed style={{ color: 'rgba(255, 255, 255, 1)', letterSpacing: 0.5 }}>{ rebate.invoice }</AcuminProCondensed>
            </View>     
            {!!rebate.web_id &&     
            <View style={{ flexDirection: 'row', width: '40%' }}>
              <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}></View>            
              <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' }}>
                <AcuminProCondensedLight style={{ fontSize: 25, color: '#21e7b6', marginLeft: -10, paddingTop:ios?5:0 }}>+5</AcuminProCondensedLight>
              </View>
            </View>}         
            {!rebate.web_id &&
            <View style={{ flexDirection: 'row', width: '40%' }}>
              <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <FontAwesome name="angle-right" style={{ color: 'rgba(254, 254, 254, 0.23)', marginTop: 0 }} size={25}></FontAwesome>
              </View>            
              <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' }}>
                <FontAwesome name={'exclamation-circle'} color={'#fedb1b'} size={30} />
              </View>
            </View>}   
          </View>
        </TouchableOpacity>      
      )
    } else {
      return <View style={{ marginBottom: 5, flexDirection: 'row', backgroundColor: '#18191a', paddingLeft: 15, height: 60, paddingBottom: 100 }}>
        <AcuminProCondensed style={{ color: 'rgba(255, 255, 255, 1)', fontSize: 17, letterSpacing: 0.5, padding: 25, paddingLeft: 10 }}>No rebate submissions found.</AcuminProCondensed>
      </View>
    }
  }

}


export class ActivitySubpage extends React.Component {

  constructor(props) {
    super(props); 
    this.state = { 
      selected: false,
      selectedImages: [],
      imageZoom: [],
      imageZoomShown: false,
      spinValue: new Animated.Value(0),
      animateOpacity: new Animated.Value(0),
    };
  }

  UNSAFE_componentWillMount = () => {
    clearTimeout(this.timeout);
  }

  componentDidMount = () => {
    this.timeout = setTimeout(() => {        
      this.startAnimation();
    }, 500); //0.25 second
  }

  startAnimation = (height) => {
    Animated.timing(
      this.state.spinValue,
        {
          toValue: 1,
          duration: 500,
          easing: Easing.EaseOut,
          useNativeDriver: true
        }
    ).start();
    Animated.timing(this.state.animateOpacity, { toValue: 1, duration: 750, useNativeDriver: true }).start();
  }

  render () {
    const { item } = this.props;
    const { imageZoom, imageZoomShown, animateOpacity } = this.state;    
    let additionalPoints = item.extra_tires.map((extraTire, index) => {            
      return parseFloat(extraTire[2]) || 0;
    }); 

    // Animation check-circle
    const spin = this.state.spinValue.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', '-720deg']
    });
    
    let tirePoint = (parseFloat(item[32]) || 0) + (parseFloat(item[33]) || 0) + (parseFloat(additionalPoints.reduce((a, b) => a + b, 0)) || 0);
    return (
      <ScrollView style={{ flex: 1, backgroundColor: '#2c2d2f' }}>            
        <View style={{ alignItems: 'center', justifyContent: 'center', backgroundColor: '#18191a', height: 50 }}>        
          <AcuminProCondensedSemiBold style={{ letterSpacing: 3, color: '#fff', textAlign: 'center', fontSize: 15 }}># {(item[23] ? item[23] : 0 )}</AcuminProCondensedSemiBold>
        </View>
        <View style={{ flex: 1 }}>
          <View style={{ height: 25, alignItems: 'flex-end' }}>
            <AcuminProCondensedLight style={{ color: '#fefefe', letterSpacing: 1, fontSize: 15, marginTop: 10 }}>{ moment(item.date_created, ['YYYY-MM-DD']).format('MM/DD/YY') }</AcuminProCondensedLight>
          </View>
          <View style={{ height: 45, alignItems: 'center', marginTop: 10 }}>
            {(item.review_status == 'approved') ? <Animated.View style={{ transform: [{rotate: spin}], opacity: animateOpacity }}><FontAwesome name={'check-circle'} color={'#6fedce'} size={30} /></Animated.View> : null }
            {(item.review_status != 'approved') ? <FontAwesome name={'times-circle'} color={'#fedb1b'} size={30} /> : null }
          </View>
            {(item.review_status == 'approved') ?
              (<View>
                <View style={{ alignSelf: 'center', marginTop: 10, marginBottom: 10 }}>
                  <AcuminProCondensedLight style={{ color: '#fefefe', fontSize: 16, letterSpacing: 1, textAlign: 'center', marginBottom: 10 }}>YOU EARNED</AcuminProCondensedLight>
                  <AcuminProCondensedLight style={{ color: '#6fedce', fontSize: 80, letterSpacing: 5, textAlign: 'center', height: 80 }}>{ tirePoint }</AcuminProCondensedLight>
                  <AcuminProCondensedLight style={{ width: 150, color: '#fefefe', fontSize: 16, letterSpacing: 1, textAlign: 'center' }}>{(typeof item.entry === 'string') ? item.entry : '______ DOLLARS FOR RECEIPT #' +  (item[23] ? item[23] : 0 )}</AcuminProCondensedLight>              
                </View>
                <View style={{ flex: 1, width: '75%', alignSelf: 'center', borderTopWidth: 1, borderColor: '#000', marginTop: 20, marginBottom: 30 }}></View>
              </View>) : null
            }
            {(item.review_status != 'approved') ?
              (<View>
                <View style={{ alignSelf: 'center', marginTop: 10, marginBottom: 10 }}>
                  <AcuminProCondensedLight style={{ color: '#fefefe', fontSize: 18, letterSpacing: 1, textAlign: 'center', marginBottom: 10 }}>SORRY, NO ______ DOLLARS AWARDED</AcuminProCondensedLight>     
                  <AcuminProCondensedLight style={{ color: '#fedb1b', fontSize: 80, letterSpacing: 5, textAlign: 'center' }}>{ item.review_status.toUpperCase()  }</AcuminProCondensedLight>
                  <AcuminProCondensedLight style={{ color: '#fefefe', fontSize: 18, letterSpacing: 1, textAlign: 'center', marginBottom: 10 }}>RECEIPT # {(item[23] ? item[23] : 0 )}</AcuminProCondensedLight> 
                </View>
                <View style={{ flex: 1, width: '75%', alignSelf: 'center', borderTopWidth: 1, borderColor: '#000', marginTop: 20, marginBottom: 30 }}></View>
                {item.denial_reason ? (<View style={{ alignSelf: 'center', marginTop: 10, marginBottom: 10 }}>
                  <AcuminProCondensedLight style={{ color: '#c3c3c3', fontSize: 22, letterSpacing: 1, textAlign: 'center', marginBottom: 10 }}>REASON FOR DENIAL:</AcuminProCondensedLight>     
                  <AcuminProCondensedLight style={{ color: '#f3f2f2', fontSize: 18, letterSpacing: 1, textAlign: 'center', marginBottom: 10 }}>{ item.denial_reason }</AcuminProCondensedLight> 
                </View>) : null }
              </View>) : null
            }
          {(item.review_status == 'approved') ?
          (<View style={{ width: '80%', alignSelf: 'center', marginTop: 10, marginBottom: 10 }}>            
            <ScrollView style={{ maxHeight: 200 }}>
              {item['32'] ? (<RenderPointBreakdown tireModel={item['17']} tirePoint={item['32']} />) : null }
              {!item['32'] ? (<AcuminProCondensedLight style={{ color: '#c3c3c3', fontSize: 18, letterSpacing: 1, textAlign: 'center', marginBottom: 10 }}>'Tire receipt not yet processed.'</AcuminProCondensedLight>) : null }
              {item['29'] ? (<RenderPointBreakdown tireModel={item['29']} tirePoint={item['33']} />) : null }
              { item.extra_tires.map((tire, index) => {
                return (                  
                <RenderPointBreakdown tireModel={tire[0]} tirePoint={tire[2]} key={index} />
                );
              }) }
            </ScrollView>
          </View>) : null }
          <View style={{ width: '80%', alignSelf: 'center', marginTop: 10, marginBottom: 10, borderWidth: 1, borderRadius: 30, backgroundColor: '#f3f2f2' }}>
            <TouchableOpacity onPress={ this.showImageView.bind(this, item['24']) }>
              <AcuminProCondensedSemiBold style={{ paddingTop: ios?20:15, paddingBottom: 15, paddingLeft: 40, paddingRight: 40, textAlign: 'center', letterSpacing: 2, fontSize: 18 }}>VIEW RECEIPT</AcuminProCondensedSemiBold>
            </TouchableOpacity>
          </View>
          {(item.review_status != 'approved') ?
          (<View style={{ width: '80%', alignSelf: 'center', marginTop: 10, marginBottom: 10 }}>
            <TouchableOpacity onPress={ this.props.openCam }>
              <AcuminProCondensedSemiBold style={{ paddingTop: ios?20:15, paddingBottom: 15, paddingLeft: 40, paddingRight: 40, borderWidth: 1, borderRadius: 30, borderColor: '#fedb1b', textAlign: 'center', letterSpacing: 2, fontSize: 18, color: '#fedb1b' }}>SUBMIT NEW RECEIPT</AcuminProCondensedSemiBold>
            </TouchableOpacity>
          </View>) : null }
        </View>
        <ImageView
          images={imageZoom}
          imageIndex={0}
          visible={imageZoomShown}
          onRequestClose={() => this.setState({ imageZoomShown: false })}
        />
      </ScrollView>  
    );
  }

  _navigate = () => {
    this.props._navigate('CameraStack')
    this.props.toggleModal();
  }

  showImageView = async (uri) => {
    if (pdfExt.indexOf(uri.split('.').pop()) > -1) {
      this.props.showPdf(uri);
      return;
    }
    if (uri) {
      this.setState({
        imageZoom: [
          {
              uri,
              width: 806,
              height: 720,
          },
        ],
        imageZoomShown: true
      });
    }
  }

  _hideImageZoom = () => {
    this.setState({
      imageZoomShown: false
    });    
  }

}
export class PieChartComp extends React.PureComponent {
  constructor(props) {
    super(props); 
    this.state = {
    };
  }

  render() {
      const { pieData, total } = this.props

      return <View style={{ justifyContent: 'center', flex: 1, marginTop: 40 }}>
        <PieChart outerRadius={'100%'} innerRadius={'70%'} style={{ height: 250, transform: [{ rotate: "30deg" }] }} data={pieData} sort={ (a, b) => b.value + a.value } />
        <View style={{ alignSelf: 'center', position: 'absolute' }}>
          <AcuminProCondensedSemiBold style={{ letterSpacing: 1, textAlign: 'center', color: '#fff', fontSize: 50, marginTop: 10 }}>{ total }</AcuminProCondensedSemiBold>
          <AcuminProCondensedSemiBold style={{ letterSpacing: 2, textAlign: 'center', color: '#fff', marginTop: -10 }}>TOTAL ______</AcuminProCondensedSemiBold>
          <AcuminProCondensedSemiBold style={{ letterSpacing: 2, textAlign: 'center', color: '#fff', marginTop: 0 }}>DOLLARS</AcuminProCondensedSemiBold>
        </View>
    </View>      
  }

}

export class Legend extends React.PureComponent {
  constructor(props) {
    super(props); 
    this.state = {
    };
  }

  render() {
      const { icoCol, points, text } = this.props

      return <View style={{ }}>
        <FontAwesomeSolid name={'circle'} color={ icoCol } style={{ position: 'absolute', left: -20, top: 12 }} />     
        <AcuminProCondensedSemiBold style={{ fontSize: 30, letterSpacing: 1, color: '#fff', paddingTop: ios ? 5 : 0 }}>{ points }</AcuminProCondensedSemiBold>
        <AcuminProCondensedSemiBold style={{ width: '100%', fontSize: 14, letterSpacing: 1, color: 'rgba(255, 255, 255, 0.57)', marginTop: -5 }}>{ text }</AcuminProCondensedSemiBold>
    </View>      
  }
}

class RenderPointBreakdown extends React.Component {

  constructor (props) {
    super(props);
    this.state = {

    };
  }

  componentDidMount = () => {

  }

  render() {
    const { tireModel, tirePoint, index } = this.props;
    return (
      <View style={{ height: 40 }}>
        <AcuminProCondensedLight style={ styles.pointsBreakdownLeft }>{ tireModel.toUpperCase() }</AcuminProCondensedLight>
        <AcuminProCondensedLight style={ styles.pointsBreakdownCenter }>..........................................................................................................................................................</AcuminProCondensedLight>
        <AcuminProCondensedBold style={ styles.pointsBreakdownRight }>{ tirePoint }</AcuminProCondensedBold>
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
  pointsBreakdownLeft: {
    color: '#c3c3c3', 
    fontSize: 18,
    letterSpacing: 1, 
    textAlign: 'left', 
    marginBottom: 10, 
    position: 'absolute', 
    backgroundColor: '#2c2d2f', 
    zIndex: 1, 
    paddingRight: 20,
    fontFamily: 'acumin-pro-condensed-light'
  },
  pointsBreakdownCenter: {
    position: 'absolute', 
    color: '#c3c3c3', 
    fontSize: 18, 
    letterSpacing: 1,
    height: 18,
    fontFamily: 'acumin-pro-condensed-light'
  },
  pointsBreakdownRight: { 
    position: 'absolute', 
    right: 0, 
    color: '#fff', 
    fontSize: 18, 
    paddingLeft: 20, 
    backgroundColor: '#2c2d2f', 
    zIndex: 1,
    fontFamily: 'acumin-pro-condensed-bold',
    textAlign: 'left',
    width: 60
  },
  shadow: {
    shadowColor: 'rgba(0,0,0,1)',
    shadowOffset: { width: 0, height: -10},
    shadowOpacity: 1,
    shadowRadius: 15,
    height: 10,
    bottom: -10,
    backgroundColor: '#fff',
    width: '100%',
    position: 'absolute',
    zIndex: 9999,
  }
});