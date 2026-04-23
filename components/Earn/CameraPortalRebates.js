import React from 'react';
import {
  View,
  TouchableOpacity,
  Image,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Platform,
  Dimensions,
  Alert,
  Animated
} from 'react-native';
import * as MediaLibrary from 'expo-media-library';
import { BlurView } from 'expo-blur'
import { Camera, CameraView, CameraType } from 'expo-camera'
import * as SecureStore from 'expo-secure-store'
import Constants from 'expo-constants'
import { FontAwesome } from '../FontAwesome';
import { Col, Row, Grid } from "react-native-easy-grid";
import ImageView from 'react-native-image-viewing';
import {decode as atob, encode as btoa} from 'base-64';
import { isIphoneX } from 'react-native-iphone-x-helper';
import * as Icon from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
//import {NavigationEvents} from 'react-navigation';
//import * as Permissions from 'expo-permissions';
import * as Print from 'expo-print';
import { Ionicons } from '@expo/vector-icons';
import { RebateButton } from '../../components/Earn/Form';
import { 
  AcuminProCondensed, 
  AcuminProCondensedMedium,
  AcuminProCondensedBold,
  AcuminProCondensedLight,
  AcuminProCondensedSemiBold,
  AcuminProCondensedBlack
} from '../StyledText';

const isCloseToBottom = ({layoutMeasurement, contentOffset, contentSize}) => {
  const paddingToBottom = 500;
  return layoutMeasurement.height + contentOffset.y >=
    contentSize.height - paddingToBottom;
};
const shadowStyle = {
  width: Dimensions.get('window').width,
  height: 1,
  color: "#2c2d2f",
  border: 50,
  radius: 0,
  opacity: 0.75,
  x: 0,
  y: 0,
}
const imgGridWidth = (Dimensions.get('window').width / 3);
const {height, width} = Dimensions.get('window');
const ios = Platform.OS == 'ios' ;
export class CameraPortalRebates extends React.Component {
  _camPerm = false;
  _qrProcessing = false;
  constructor (props) {
    super(props)

    this.state = this.defaultState()
  }

  defaultState() {
    return {
      latestImg: '../../assets/images/camera-icon.png',
      images: [],
      blurCamera: true,
      review: false,
      imgChunks: [],
      photos: [],
      showOpt: null,
      imageZoom: [],
      imageZoomShown: false,
      isLoading: false,
      showSuccess: false,
      selectPhotos: false,
      selected: false,
      selectedImages: [],
      reviewBigImage: '../../assets/images/camera-icon.png',
      groupBy: 25,
      imgArr: [],
      lastCursor: 0,
      percent: 0,
      unmountCamera: false,
      showBlur: true,
      cameraRollCursor: null,
      cameraRollHasNextPage: true,
      cameraRollLoading: true,
      isSelectPhotosLoading: true,
      email: null,
      password: null,
      qrValid: false,
      qrCode: '',
      imagesB64: [],
      qrMessage: 'Validating QR Code...',
      qrMessageShow: false,
      qrAnimation: new Animated.Value(0),
      qrShowLock: false
    }
  }

  componentDidMount = async () => {    
    await Camera.requestCameraPermissionsAsync()
    const result = await Camera.getCameraPermissionsAsync();
    if (result.status != 'granted') {
      alert('Camera permission has not been granted.')
      await Camera.requestCameraPermissionsAsync()
    } else { this._camPerm = true }

    await MediaLibrary.requestPermissionsAsync();

    this.setState({
      email: await SecureStore.getItemAsync("email"),
      password: await SecureStore.getItemAsync("password"),
    });

    /*const result = await Camera.requestCameraPermissionsAsync();
    const cameraRoll = await MediaLibrary.requestPermissionsAsync();
    //console.log('cameraRoll', cameraRoll)
    if (result.status != 'granted' || cameraRoll.status != 'granted') {
      alert('Camera permission has not been granted.')
    } else { this._camPerm = true }*/

    /*const result = await Permissions.askAsync(Permissions.CAMERA, Permissions.CAMERA_ROLL)

    if (result.permissions.camera.status != 'granted' || result.permissions.cameraRoll.status != 'granted') {
      alert('Camera permission has not been granted.')
    } else { this._camPerm = true }*/
    /*const result = await Permissions.askAsync(Permissions.CAMERA)
    console.log(result)
    if (result.permissions.camera.status != 'granted') {
      alert('Camera permission has not been granted.')
    } else { this._camPerm = true }

    await MediaLibrary.requestPermissionsAsync();

    this.setState({
      email: await SecureStore.getItemAsync("email"),
      password: await SecureStore.getItemAsync("password"),
    });*/
    
    /*this.props.navigation.addListener('didFocus', () => {
      this.props.borderTopWidth(0);
    });

    const { action }  = this.props.navigation.state.params;
    switch (action) {
      case('takePhoto'):
        this.showCamera();
        break;
      case('selectPhotos'):
        this._selectPhotos();
        break;
    }*/

  }

  _navigate = (route) => {
    this.props.navigation.navigate(route);
  }

  render() {
    const { latestImg, images, photos, isLoading, showSuccess, selectPhotos, qrValid, qrMessage, qrMessageShow, qrAnimation, qrShowLock,
      selected, reviewBigImage, showDeleteBtn, cameraRollLoading, isSelectPhotosLoading } = this.state

    // console.log('show success', showSuccess)

    return (       
      <View style={[{ flex: 0.9, backgroundColor: '#18191a' }, this.props.style]}> 

        {/*<NavigationEvents
          onWillFocus={() => {
            this.setState({unmountCamera: false})
          }}
          onWillBlur={() => {
            this.setState({unmountCamera: true})
          }}
        />*/}

        {(this.state.review == false && ! this.state.unmountCamera && this._camPerm) ? 
        <CameraView style={[ this.props.style, {height: '90%', position: 'absolute', width: '100%', marginBottom: 150}]} ref={ref => { this.camera = ref }}
          onCameraReady={this.collectPictureSizes} pictureSize={this.state.pictureSize}>
          </CameraView> : null}
            
          {this.state.showBlur && <BlurView tint="dark" intensity={100} style={[ StyleSheet.absoluteFill, { position: 'absolute', zIndex: 10 } ]}></BlurView>}
          {this.state.blurCamera ? <View style={[ StyleSheet.absoluteFill, {paddingRight: 50, paddingLeft: 50, alignItems: 'center', zIndex: 11, marginTop: (isIphoneX() ? 150 : 100) }]}>
          <AcuminProCondensedLight style={ styles.overlayText1 }>UPLOAD</AcuminProCondensedLight>
          <AcuminProCondensedLight style={ styles.overlayText2 }>REBATES</AcuminProCondensedLight>
          <AcuminProCondensedMedium style={ styles.overlayDesc }>Choose how you'd like to send your customer's rebate to confirm their purchased tires.</AcuminProCondensedMedium>                        
          <TouchableOpacity onPress={ this.showCamera } style={ styles.takePhoto }>
            <FontAwesome name="camera-alt" size={30} color='#fedb1b' style={styles.photoButtonIcon} />
            <AcuminProCondensedSemiBold style={ styles.takePhotoText}>TAKE PHOTOS</AcuminProCondensedSemiBold>
          </TouchableOpacity>
          <TouchableOpacity onPress={ this._selectPhotos } style={ styles.selectPhotos }>
            <FontAwesome name="image" size={30} color='#fefefe' style={styles.photoButtonIcon} />
            <AcuminProCondensedSemiBold style={ styles.selectPhotoText }>SELECT PHOTOS</AcuminProCondensedSemiBold>
          </TouchableOpacity>
        </View> : null}         

        { this.state.showBlur && <TouchableOpacity onPress={ this.goBack } 
          style={{ position: 'absolute', zIndex: 99, top: 15, left: 10 }}>
          <Ionicons name={ 'ios-close' } size={ 32.5 } color="#fff"  style={{ textAlign: 'center', width: 30, height: 30, padding: 0 }} />
        </TouchableOpacity>}

        {(this.state.blurCamera || this.state.review) ? null : (<View style={{backgroundColor: '#18191a', height: 50}}>
          <TouchableOpacity onPress={ ev => this.setState( this.defaultState()) } 
          style={{ position: 'absolute', zIndex: 99, top: 15, left: 10 }}>
          <Ionicons name={ 'ios-arrow-back' } size={ 27.5 } color="#fff"  style={{ textAlign: 'center', width: 30, height: 30, padding: 0 }} />
        </TouchableOpacity>

          <AcuminProCondensedSemiBold style={{ letterSpacing: 4, color: '#fff', textAlign: 'center', marginTop: 22, fontSize: 15 }}>TAKE REBATE PHOTOS</AcuminProCondensedSemiBold>

          <TouchableOpacity onPress={this._selectPhotos} style={{ position: 'absolute', zIndex: 5, right: 0, }}>
          <FontAwesome name={'image'} size={26} color={'#fff'} style={{ padding: 15, right: 0, zIndex: 4}} />
          </TouchableOpacity></View>
        )}

        { qrMessageShow ? <Animated.View style={{ backgroundColor: '#6fedce', padding: 20, bottom: qrAnimation, position: 'absolute', width: '100%' }}>
          { qrShowLock ? <FontAwesome name={'unlock'} style={{ left: 17.5, top: 22.5, position: 'absolute' }} size={15} /> : null }
          <Text style={{ marginLeft:20 }}>{ qrMessage }</Text>
        </Animated.View> : null }
        {(this.state.blurCamera || this.state.review) ? null : 
        <View style={{backgroundColor: '#2c2d2f', height: 110, width: '100%', bottom: 0, borderBottomWidth: (isIphoneX() ? 10 : 0), borderBottomColor: '#2c2d2f', position: 'absolute'}}>
          <View style={ styles.imageCount }>
            <TouchableOpacity onPress={this.review} >
              <View style={{ height: 75 }}>
                <Image source={{ uri: latestImg }} key={ latestImg} style={ styles.imagePreview }/>
                <View style={ styles.imagePlaceholder }></View>
              </View>
              <View style={ styles.imageLengthWrapper }><AcuminProCondensedBold style={ styles.imageLength }>{images.length}</AcuminProCondensedBold></View>
            </TouchableOpacity>
          </View>
          <TouchableOpacity onPress={ this.takePicture } style={ styles.shutterIcon }>
            <Image source={ require('../../assets/images/camera-border-cropped.png') } resizeMode='contain' style={ styles.shutter } />
            <FontAwesome name="camera-alt" size={30} color="white" style={{ padding: 20 }} />
          </TouchableOpacity>
          <TouchableOpacity onPress={ () => images.length?this.review():alert('Please take a photo of your rebate.') } style={ styles.doneText }>
            <AcuminProCondensedSemiBold style={{ fontSize: 15, color: '#fff', letterSpacing: 2, alignItems: 'flex-start', marginRight: 15, height: 15 }}>DONE</AcuminProCondensedSemiBold>
            <FontAwesome name="arrow-right" size={20} color="white" style={{ alignItems: 'flex-end' }} />       
          </TouchableOpacity>
        </View>
        }

        {this.state.review ? 
        <View style={[StyleSheet.absoluteFill]}>
          {isLoading && (
            <View style={[StyleSheet.absoluteFill, {backgroundColor: '#000', opacity: .5, zIndex: 3}]}>
              <ActivityIndicator size="large" style={{ top: '50%', left: '45%', position: 'absolute', zIndex: 3 }} />
              <Text style={{color: '#fff', fontSize: 30, top: '55%', left: '45%', position: 'absolute', zIndex: 3}}>{this.state.percent}%</Text>
            </View>
          )} 
          
          {!showSuccess &&  <TouchableOpacity onPress={ ev => this.setState( this.defaultState()) } style={{ position: 'absolute', zIndex: 99, top: 15, left: 10 }}>
          <Ionicons name={ 'ios-arrow-back' } size={ 27.5 } color="#fff"  style={{ textAlign: 'center', width: 30, height: 30, padding: 0 }} />
          </TouchableOpacity>}

          {!showSuccess && <AcuminProCondensedSemiBold style={{ letterSpacing: 4, color: '#fff', textAlign: 'center', marginTop: 22, fontSize: 15 }}>{ (!this.state.showOpt ? (showSuccess ? 'SUCCESS!' : 'REVIEW & CONFIRM') : 'ALL PHOTOS') }</AcuminProCondensedSemiBold>}
          
          {(!showSuccess && selectPhotos) && <TouchableOpacity onPress={this.showCamera} style={{ position: 'absolute', zIndex: 5, right: 0, }}>
            <FontAwesome name={'camera-alt'} size={26} color={'#fff'} style={{ padding: 15, right: 0, zIndex: 4}} />
          </TouchableOpacity>}

          {showSuccess ? null : <ScrollView 
          style={{ marginTop: (isIphoneX() ? 10 :10), backgroundColor: '#fff', height: (showSuccess ? '100%' : '77%') }} 
          keyboardShouldPersistTaps='always'
          indicatorStyle='white'
          onScroll={({nativeEvent}) => {
            if (isCloseToBottom(nativeEvent)) {
              if (selectPhotos) {
                this._loadMorePhotos();
              }
            }
          }}
          scrollEventThrottle={400}> 
            {selectPhotos &&
            <TouchableOpacity onPress={() => this.showModal(reviewBigImage)}>
              <Image source={{ uri: reviewBigImage }} style={{ height: 180, flex:1 }} />
              <FontAwesome name={'expand'} size={30} color={'#fff'} style={{ position: 'absolute', right: 15, top: 15 }} />
            </TouchableOpacity>      
            }            
            {(isSelectPhotosLoading && selectPhotos) &&
            <View style={[StyleSheet.absoluteFill]}>
              <ActivityIndicator size="large" style={{ top: '50%', left: '45%', position: 'absolute', zIndex: 3 }} />
            </View>}
            {!selectPhotos &&
              <View style={{ marginBottom: 20 }}>
                <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                  <Image source={ require('../../assets/images/review-banner.png') } style={{ width: 120, height: 130, flex:1 }} resizeMode='contain' />                                
                </View>
                <View style={{ flex: 1, alignItems: 'center' }}>
                  <AcuminProCondensedLight style={{ letterSpacing: 2, fontSize: 25 }}>REVIEW YOUR</AcuminProCondensedLight>
                  <AcuminProCondensedLight style={{ letterSpacing: 3, fontSize: 40 }}>REBATES</AcuminProCondensedLight>
                 </View>
              </View>
            }
            {this.state.imgChunks.map((chunk, i) => {
              let multi = i * 3;
              if (selectPhotos) {
                return (
                  <Grid key={'chunk' + i} style={{ marginTop: 5 }}>
                    <Col style={styles.imageWrapper}>{chunk[0] && 
                      <ReviewImage style={{ marginLeft: 5 }} removeInv={this.removeInv} showDeleteBtn={showDeleteBtn} reviewBigImage={this.reviewBigImage} removeSelectedImages={this.removeSelectedImages} showModal={this.showModal} selectPhotos={this.state.selectPhotos} selectedImages={this.selectedImages} uri={chunk[0]} />
                    }</Col>
                    <Col style={styles.imageWrapper}>{chunk[1] && 
                      <ReviewImage removeInv={this.removeInv} showDeleteBtn={showDeleteBtn} reviewBigImage={this.reviewBigImage} removeSelectedImages={this.removeSelectedImages} showModal={this.showModal} selectPhotos={this.state.selectPhotos} selectedImages={this.selectedImages} uri={chunk[1]} />
                    }</Col>
                    <Col style={styles.imageWrapper}>{chunk[2] && 
                      <ReviewImage style={{ marginRight: 5 }} removeInv={this.removeInv} showDeleteBtn={showDeleteBtn} reviewBigImage={this.reviewBigImage} removeSelectedImages={this.removeSelectedImages} showModal={this.showModal} selectPhotos={this.state.selectPhotos} selectedImages={this.selectedImages} uri={chunk[2]} />
                    }</Col>
                  </Grid>
                );
              } else {
                return (
                  <View key={'chunk' + i} style={{ flex: 1 }}>
                    <View style={{ backgroundColor:  (((i*3) % 2 != 0) ? '#fff' : '#f1f4f6') }}>
                        <ReviewImageGrid chunk={1} showModal={this.showModal} removeInv={this.removeInv} uri={chunk[0]} i={i} />
                    </View>
                    {chunk[1] && <View style={{ backgroundColor:  ((((i*3) + 1) % 2 != 0) ? '#fff' : '#f1f4f6') }}>
                        <ReviewImageGrid chunk={2} showModal={this.showModal} removeInv={this.removeInv} uri={chunk[1]} i={i} />
                    </View>}
                    {chunk[2] && <View style={{ backgroundColor:  ((((i*3) + 2) % 2 != 0) ? '#fff' : '#f1f4f6') }}>
                        <ReviewImageGrid chunk={3} showModal={this.showModal} removeInv={this.removeInv} uri={chunk[2]} i={i} />
                      </View>}
                  </View>
                );
              }
            })}            

              {selectPhotos == false && showSuccess == false ?
                <View style={{ height: 200, marginTop: 50, width: '80%', alignSelf: 'center' }}>
                  <Text style={{ fontSize: 15 }}>
                    <AcuminProCondensedBold>PRO TIP: </AcuminProCondensedBold>
                    <AcuminProCondensed>Make sure the photos you took are clear so they don't cause a delay in approval!</AcuminProCondensed>
                  </Text>
                  {/*<View style={{ marginTop: 25 }}>
                    <AcuminProCondensedBold style={{ marginBottom: 6 }}>New for 2023 - Save time and earn more points!</AcuminProCondensedBold>
                    <AcuminProCondensed>By submitting a rebate for a customer, a tire sale using the same invoice will also be submitted automatically for you. You will no longer need to submit a separate tire sale to earn those points. Nothing additional is needed on your end!</AcuminProCondensed>
              </View>*/}
                  {/*<AcuminProCondensed style={{ fontSize: 15, width: '60%', marginTop: 10 }}>Last chance to make sure your receipts are good to submit. Make sure the photos you took are clear so they don’t cause a delay in approval!</AcuminProCondensed>*/}
                </View>
              : null}
            
            <View style={{ backgroundColor: '#fff', width: '100%', height: 100 }} />
            </ScrollView>}
            { (selectPhotos && cameraRollLoading) && <ActivityIndicator color={'#fff'} size="large" style={{ bottom: '50%', left: '45%', position: 'absolute', zIndex: 3 }} /> }

            { selectPhotos && <View setting={shadowStyle}><View style={[ styles.shadow ]}></View><View /></View> }
            {showSuccess == false ? <View style={{ backgroundColor: '#2c2d2f', height: 100, width: '100%', alignItems: 'center',  }}>
              <View style={{ marginTop: 10,flexDirection: 'row', padding: 10 }}>
                {/* !selectPhotos &&
                <TouchableOpacity onPress={this.editInv}  style={{ flex: 1 }}>
                  <AcuminProCondensedSemiBold style={{ letterSpacing: 2, height: 50, backgroundColor: '#ebedf1', textAlign: 'center', lineHeight: 55, marginRight: 10 }}>EDIT</AcuminProCondensedSemiBold>
                </TouchableOpacity>
                */}
                { (images.length || selectPhotos) &&
                
                <RebateButton 
                  text={ <View style={{ flexDirection: 'row', paddingTop: 5, paddingBottom: 5 }}>
                    <AcuminProCondensedBlack style={{ fontSize: 16, letterSpacing: 2, paddingTop: ios ? 5 : 0 }}>COMPLETE & SUBMIT REBATE</AcuminProCondensedBlack> 
                    <FontAwesome style={{ color: '#000', marginLeft: 10 }} name={'arrow-right'} size={16}></FontAwesome>
                  </View> }
                  action={ this.submitInv }
                />    
                }
                { (!selectPhotos && !images.length) &&
                <TouchableOpacity onPress={this.showCamera}  style={{flex: 1}}>
                  <AcuminProCondensedSemiBold style={{ letterSpacing: 2,  height: 60, backgroundColor: '#6fedce', textAlign: 'center', lineHeight: (Platform.OS == 'android' ? 60 : 65), fontSize: 20 }}>{ 'TAKE PHOTOS' }</AcuminProCondensedSemiBold>
                </TouchableOpacity>
                }
              </View>
            </View> : null }

            {showSuccess == true ? <View style={{ height: '100%', backgroundColor: '#f3f2f2', alignItems: 'center', paddingTop: isIphoneX() ? 0 : ((height < 600) ? 0 : 0), marginTop: (selectPhotos ? 0  : 0) }}>
              
              <View style={{ backgroundColor: '#18191a', height: 50, width: '100%', alignItems: 'center',  }}>
                <AcuminProCondensedSemiBold style={{ letterSpacing: 4, color: '#fff', textAlign: 'center', marginTop: 22, fontSize: 15 }}>{ 'SUCCESS!' }</AcuminProCondensedSemiBold>
              </View>
              <Image source={ require('../../assets/images/slide-icon.png') } resizeMode='contain' style={{ width: '70%', height: 200 }} />
              <AcuminProCondensedSemiBold style={{ letterSpacing: 1, fontSize: 20, width: 200, textAlign: 'center', marginTop: ((height < 600) ? 0 : 20) }}>YOU'VE SUBMITTED RECEIPTS FOR ______ DOLLARS!</AcuminProCondensedSemiBold>
              <AcuminProCondensed style={{ width: 250, marginTop: 20, fontSize: 15 }}>Nice work! Your submission is currently under review - give us a few days to make sure it all looks good. Approvals will be logged in your “Activity” tab. If there’s an issue with an invoice, we’ll also let you know so you can fix and resubmit for ______ Dollars.</AcuminProCondensed>
              <TouchableOpacity onPress={ ev => this.setState(this.defaultState()) }  style={{ }}>
                <AcuminProCondensedSemiBold style={{ letterSpacing: 2, width: 250, height: 50, borderWidth: 1, backgroundColor: '#f3f2f2', textAlign: 'center', lineHeight: 52, marginTop: ((height < 600) ? 15 : 30), fontSize: 16 }}>SUBMIT MORE RECEIPTS</AcuminProCondensedSemiBold>
              </TouchableOpacity>
              <TouchableOpacity onPress={ this.props._goToHome.bind(this, 'HomeStack') }  style={{ flexDirection: 'row', padding: 20, marginTop: 10 }}>
                <FontAwesome name={'arrow-left'} size={20} color={'#000'} style={{ top: -2, marginRight: 10 }} />
                <AcuminProCondensedSemiBold style={{ letterSpacing: 2, textAlign: 'center', fontSize: 16 }}>GO TO APP HOME</AcuminProCondensedSemiBold>
              </TouchableOpacity>
            </View> : null}

            <ImageView
              images={this.state.imageZoom}
              imageIndex={0}
              visible={this.state.imageZoomShown}
              onRequestClose={this._hideImageZoom}
            />
          </View> : null }
      </View>
    );
  }

  _processQrCode = (qrData) => {

    if (this._qrProcessing || this.state.qrValid) { return; }
    //console.log('_processQrCode');
    this._qrProcessing = true;
    let cred = this.state.email + ':' + this.state.password;
    
    const xhr = new XMLHttpRequest()
    xhr.open('get', Constants.expoConfig.extra.endpoints.verifyQrCode + "?qrcode=" + qrData.data)
    xhr.setRequestHeader('Authorization', 'Basic '+ btoa(cred))
    xhr.onload = (e) => {
        if (e.target.readyState == e.target.DONE) {
            const response = JSON.parse(e.target.responseText);
            clearTimeout(this.qrTimeout);
            this._animateQrMessage(true);
            if (response.hasOwnProperty('qrcode') && response.qrcode != null) {
              if (response.qrcode.hasOwnProperty('code') && response.qrcode.hasOwnProperty('status')) {
                if (response.qrcode.status == 0) {
                  this.setState({
                    qrMessageShow: true,
                    qrValid: true, 
                    qrCode: qrData.data,
                    qrShowLock: true,
                    qrMessage: ((this.state.images.length > 0) ? 'Cool - now take a photo(s) of the invoice for your ______ tire order. When complete, hit "Done" in the lower right corner and we\'ll review your submission.' : "Certificate Mode Unlocked! \nPlease take a photo of the ______ certificate you received from your rep.")
                  });
                } else {
                  this.setState({ 
                    qrShowLock: false,
                    qrValid: false, 
                    qrCode: qrData.data,
                    qrMessage: 'Sorry, QR Code already used',
                    qrMessageShow: true
                  });
                  this.qrTimeout = setTimeout(this._animateQrMessage.bind(this, false), 5000);
                }
              }
            } else {
              this.setState({ 
                qrShowLock: false,
                qrValid: false, 
                qrCode: qrData.data,
                qrMessage: 'Sorry, QR Code invalid',
                qrMessageShow: true
              });
              this.qrTimeout = setTimeout(this._animateQrMessage.bind(this, false), 5000);
              console.log('response invalid', response);
            }
        }
        this._qrProcessing = false;
    }
    xhr.onerror = (e) => {
        console.log(e)
    }
    xhr.send()
  }

  _animateQrMessage = (show) => {
    const {qrAnimation} = this.state;
    if (show) {
      Animated.timing(qrAnimation, { toValue: 110, duration: 500, useNativeDriver: true }).start();
    } else {
      Animated.timing(qrAnimation, { toValue: 0, duration: 500, useNativeDriver: true }).start();
    }
  }

  reviewBigImage = (uri) => {
    this.setState({
      reviewBigImage: uri
    });
  }

  removeSelectedImages = (uri) => {
    const {selectedImages} = this.state;
    var index = selectedImages.indexOf(uri);
    if (index !== -1) {
      this.setState({
        selectedImages: selectedImages.filter((value, index, selectedImages) => {
          return value != uri;
        })
      });
    }
  }

  selectedImages = (uri) => {
    const {selectedImages} = this.state;
    this.setState({
      selectedImages: [...new Set(selectedImages), uri]
    });    
  }

  _goToHome = () => {
    this.setState(this.defaultState())
    this.props.setNavigationVisible(true)

    this.props.toggleClose(true)
    this.props.toggleModal()
    this.props.navigation.navigate('HomeStack')
  }

  submitMore = () => {

    this._navigate('CameraStack');
    /*this.setState(this.defaultState());
    this.showTabBar()
    
    this.props.toggleClose(true);
    this.props.borderTopWidth(0);*/
  }

  _hideImageZoom = () => {
    this.setState({
      imageZoomShown: false
    });    
  }

  showModal = (uri) => {    
    this.setState({
      imageZoom: [
        {
            uri,
            title: 'Rebate',
            width: 806,
            height: 720,
        },
      ],
      imageZoomShown: true
    });
  }

  takePicture = async () => {
    if (this.camera) {
      this.camera.takePictureAsync({ skipProcessing: true, base64: true, quality: 0.1 }).then((data) => {
        this.setState({
          latestImg: data.uri,
          images: [...this.state.images, data.uri],
          imagesB64: [...this.state.imagesB64, data.base64],
          qrMessage: (this.state.qrValid ? 'Cool - now take a photo(s) of the invoice for your ______ tire order. When complete, hit "Done" in the lower right corner and we\'ll review your submission.' : 'Invalid QR Code, please try again')
        });  
      });
    }
  }

  review = async photo => {
    this.setState({
      imgChunks: this.groupImage(),
      review: true,
      qrMessageShow: false
    }, () => this.setState({ qrMessageShow: false })); 
    this.props.toggleClose(true);
  }

  _pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [4, 3],
    });

    console.log(result);

    if (!result.cancelled) {
      this.setState({ image: result.uri });
    }
  }

  _getPhotosAsync = async () => {
    const { groupBy, lastCursor } = this.state;
    
    //const result = await Permissions.askAsync(Permissions.CAMERA_ROLL)
    const result = await MediaLibrary.requestPermissionsAsync();

    if (result.status != 'granted') {
      return
    }

    let fetchParams = {
      first: 25,
      assetType: "Photos",
      sortBy: MediaLibrary.SortBy.creationTime
    }

    if (Platform.OS === 'ios') { fetchParams.groupTypes = "All"; }

    let imgArr = [];
    await MediaLibrary.getAssetsAsync(fetchParams).then( photos => {
      for (let { uri } of photos.assets) {
        imgArr.push(uri.replace('ph://', 'assets-library://asset/asset.JPG?id='));
      }

      this.setState({
        images: imgArr,
        imgArr,
        cameraRollCursor: photos.endCursor
      });

      this.setState({
        imgChunks: this.groupImage(),
        review: true,
        reviewBigImage: this.state.images[0],
        lastCursor: 0,
        cameraRollHasNextPage: photos.hasNextPage,
        cameraRollLoading: false,
        isSelectPhotosLoading: false
      });
    });
    /*let photos = await CameraRoll.getPhotos(fetchParams).then((photos) => {
      for (let { node: photo } of photos.edges) {
        imgArr.push(photo.image.uri);
      }

      this.setState({
        images: imgArr,
        imgArr,
        cameraRollCursor: photos.page_info.end_cursor
      });

      this.setState({
        imgChunks: this.groupImage(),
        review: true,
        reviewBigImage: this.state.images[0],
        lastCursor: 0,
        cameraRollHasNextPage: photos.page_info.has_next_page,
        cameraRollLoading: false,
        isSelectPhotosLoading: false
      });
    });*/

  }

  groupImage = () => {    
    var imgProcess = [];
    var i,j,temparray,chunk = 3;
    for (i=0,j=this.state.images.length; i<j; i+=chunk) {
        imgProcess.push(this.state.images.slice(i,i+chunk));
    }
    return imgProcess;
  }

  groupImage2 = (imgArr) => {    
    var imgProcess = [];
    var i,j,temparray,chunk = 3;
    for (i=0,j=imgArr.length; i<j; i+=chunk) {
        imgProcess.push(this.state.images.slice(i,i+chunk));
    }
    return imgProcess;
  }

  _loadMorePhotos = async () => {
    const { groupBy, lastCursor, imgArr, images, cameraRollCursor, cameraRollHasNextPage } = this.state;

    if (!cameraRollHasNextPage) { return; }

    this.setState({
      cameraRollLoading: true
    });

    let fetchParams = {
      first: 25,
      assetType: "Photos",
      sortBy: MediaLibrary.SortBy.creationTime
    }

    if (Platform.OS === 'ios') { fetchParams.groupTypes = "All"; }

    if (cameraRollCursor) {
      fetchParams.after = cameraRollCursor;
    }

    let nextImages = []
    await MediaLibrary.getAssetsAsync(fetchParams).then( photos => {
      for (let { uri } of photos.assets) {
        nextImages.push(uri.replace('ph://', 'assets-library://asset/asset.JPG?id='));
      }
      
      if (nextImages.length) {
        this.setState({
          images: [...images, ...nextImages],      
          imgChunks: this.groupImage(),
          review: true,
          cameraRollCursor: photos.endCursor,
          cameraRollHasNextPage: photos.hasNextPage,
          cameraRollLoading: false
        });
      }
    });
    if (images.length < imgArr.length) {
      /*console.log('lastCursor', lastCursor);
      console.log('groupBy', groupBy);
      console.log('lastCursor * groupBy', (lastCursor * groupBy));
      console.log('(lastCursor * groupBy) + groupBy)', (lastCursor * groupBy) + groupBy);
      console.log('images.length = imgArr.length', images.length + " = " + imgArr.length);
      console.log('images.length > imgArr.length', (images.length == imgArr.length));*/
      /*this.setState({
        images: images.concat(imgArr.slice(((lastCursor+1) * groupBy), ((lastCursor+1) * groupBy) + groupBy)),      
      });

      this.setState({
        imgChunks: this.groupImage(),
        review: true,
        reviewBigImage: images[0],
        lastCursor: lastCursor + 1
      });*/
    }
  }

  showTabBar = () => {
    this.props.setNavigationVisible(true)
  }

  hideTabBar = () => {
    this.props.setNavigationVisible(false)
  }

  _selectPhotos = () => {

    this.hideTabBar()

    this.setState({
      review: true,
      blurCamera: false,
      showBlur: false,
      showOpt: true,
      selectPhotos: true,
      images: [],
    });
    this._getPhotosAsync().catch(error => { console.error(error); });
    this.props.toggleClose(true);
    this.props.borderTopWidth(12);
  }

  showCamera = async () => {

    this.props.setNavigationVisible(false);
    
    this.props.borderTopWidth(12);

    this.setState({      
      review: false,
      blurCamera: false,
      showOpt: false,
      images: [],      
      selectPhotos: false,
      showBlur: false
    })
  }

  goBack = () => {
    this.props.goBack()
  }

  submitInv = () => {
    
    if (!this.state.images.length) {
      Alert.alert('Error', 'There are no rebates to upload.');
      this.props.toggleClose(true);
      this.showCamera();
      return;
    }    
    if (this.state.selectPhotos && !this.state.selectedImages.length) {
      Alert.alert('Error', 'There are no rebates to upload.');
      return;
    }    

    this.setState({
      isLoading: true
    });

    let formdata = new FormData();
    formdata.append("action", "upload-image");
    this.setState({uploading: true})

    if (this.state.selectPhotos) {
      this.state.selectedImages.map((uri, i) => {
        formdata.append("files[]", {uri: uri, name: 'image.jpg', type: 'multipart/form-data'})
      });
      this.xhrSubmit(formdata);
    } else {      
      if (this.state.qrCode) {
        this.generatePdf().then(data => {
          formdata.append("invoices[]", {uri: data, name: 'certificate.pdf', type: 'multipart/form-data'});
          formdata.append("qrcode", this.state.qrCode);
          this.xhrSubmit(formdata);
        });
      } else {
        this.state.images.map((uri, i) => {
          formdata.append("files[]", {uri: uri, name: 'image.jpg', type: 'multipart/form-data'})
        });
        this.xhrSubmit(formdata);
      }
    }

    /*    
    // Submit tire points using fetch    
    fetch(Constants.expoConfig.extra.endpoints.uploadPoints,{
      method: 'post', 
      headers: new Headers({
        'Authorization': 'Basic '+ btoa(cred), 
      }),
      rejectUnauthorized: false,
      body: formdata
    })
    .then((response) => response.json())
    .then((responseJson) => {
      console.log('responseJson', JSON.stringify(responseJson));
      this.setState({ 
        showSuccess: true,
        isLoading: false
      });
    })
    .catch((error) => {
      console.error('error', error);
    });*/
  }

  xhrSubmit = (formdata) => {

    let cred = this.state.email + ':' + this.state.password;
    const xhr = new XMLHttpRequest()

    xhr.open('post', Constants.expoConfig.extra.endpoints.rebateSubmission)

    xhr.onload = (e) => {
        if (e.target.readyState == e.target.DONE) {
            const response = JSON.parse(e.target.responseText)
            //this.setState({showSuccess: true, isLoading: false})
            this.props._success(response)
        }
    }
    xhr.onerror = (e) => {
        console.log(e)
        //alert(e)
    }

    xhr.upload.onprogress = (e) => {
        const percent = Math.floor((e.loaded / e.total) * 100)

        this.setState({percent})
    }

    xhr.setRequestHeader('x-from', 'dppapp')
    xhr.send(formdata)
  }

  generatePdf = async () => {
    const { qrCode, imagesB64 } = this.state;
    let imgHTMl = '';
    imagesB64.map((B64, i) => {
      imgHTMl += '<img style="display: block; margin-left: auto; margin-right: auto; width: 75%;" src="data:image/jpeg;base64,' + B64 + '" /><br /><br />';
    });
    const response = await Print.printToFileAsync({ 'html': '<h1 style="margin-top: 25px; text-align: center; width: 100%">QR Code: ' + qrCode + '</h1> <br /><br />' + imgHTMl });
    
    console.log(response.uri);
    return response.uri;
  }

  editInv = () => {
    this.setState({
      showDeleteBtn: !this.state.showDeleteBtn
    });
  }

  removeInv = (uri) => {
    
    let imgArr = this.state.images;
    let index = imgArr.indexOf(uri);
    imgArr.splice(index, 1);

    var imgProcess = [];
    var i,j,temparray,chunk = 3;
    for (i=0,j=imgArr.length; i<j; i+=chunk) {
        imgProcess.push(imgArr.slice(i,i+chunk));
    }
    this.setState({
      imgChunks: imgProcess,
    });    
  }

}

class ReviewImage extends React.Component {  
  constructor() {
    super(); 
    this.state = { 
      selected: false,
      selectedImages: [],
    };
  }

  componentDidMount =  () => {
    
  }

  render() {
    const { uri, selectPhotos, showDeleteBtn, removeInv, reviewImage, style } = this.props;
    const { selected } = this.state;
    if (reviewImage) {
      return (
        <View style={{alignSelf: 'center' }}>
          <TouchableOpacity onPress={() => this.showModal(uri)} >
            <Image source={{ uri: uri }} style={[ styles.reviewImageCol1 ]} />
          </TouchableOpacity>                      
        </View>
      );
    }
    else {
      return (
        <View style={[{alignSelf: 'center', }, style]}>
          {showDeleteBtn ? <TouchableOpacity onPress={ () => this.removeInv(uri) } style={{ top: -12, left: -5, padding: 5, position: 'absolute', zIndex: 2 }}>
            <Icon.Ionicons name={Platform.OS === 'ios' ? 'ios-remove-circle' : 'md-remove-circle'} size={25} color={'#ff0000'} />          
          </TouchableOpacity> : null}
          <TouchableOpacity onPress={() => this.showModal(uri)} style={{ backgroundColor: (selected ? '#000' : '#fff'), marginTop: 3 }}>
            <Image source={{ uri: uri }} style={[ styles.imageReview, { opacity: (selected ? 0.5 : 1), width: imgGridWidth - 10 } ]} />
            {selected ? <View style={{ alignItems: 'center', justifyContent: 'center', zIndex: 3, flex: 1, position: 'absolute', height: '100%', width: '100%', borderWidth: 1 }}>
              <FontAwesome name={'check-circle'} color={'#6fedce'} style={{ }} size={28} />
            </View>: null}
          </TouchableOpacity>                      
        </View>
      );
    }
  }

  showModal = () => {
    const {uri, selectPhotos} = this.props;
    const {selected, selectedImages} = this.state;
    if (selectPhotos) {
      this.setState ({
        selected: !selected,
      });
      if (selected == false) {
        this.props.selectedImages(uri);
      } else {
        this.props.removeSelectedImages(uri);
      }
      this.props.reviewBigImage(uri);
    } else {
      this.props.showModal(uri);
    }
  }

  removeInv = (uri) => {
    this.props.removeInv(uri);
  }

}


class ReviewImageGrid extends React.Component {  
  constructor() {
    super(); 
    this.state = { 
      selected: false,
      selectedImages: [],
    };
  }

  componentDidMount =  () => {
    
  }

  render() {
    const { uri, i, chunk } = this.props;

    return (
      <Grid>
        <Col style={{ justifyContent: 'center', alignItems: 'flex-end' }}>
          <ReviewImage uri={uri} reviewImage={2} showModal={this.props.showModal} />           
        </Col>
        <Col size={2} style={{ justifyContent: 'center' }}>
          <TouchableOpacity onPress={() => this.props.showModal(uri)} >
            <AcuminProCondensedLight style={{ marginLeft: 10, fontSize: 18, height: 18, letterSpacing: 1, marginTop: (Platform.OS == 'android' ? -5 : 3) }}>Rebate #{(i*3) + chunk}</AcuminProCondensedLight>
          </TouchableOpacity>
        </Col>
        <Col style={[ styles.reviewImageCol, { } ]}>
          <TouchableOpacity onPress={() => this.props.showModal(uri)} >
            <FontAwesome name="angle-right" style={{ color: 'rgba(0, 0, 0, 1)', padding: 10 }} size={30}></FontAwesome>
          </TouchableOpacity>
        </Col>
        <Col style={[ styles.reviewImageCol, { backgroundColor: ((((i*3) + chunk) % 2 == 0) ? '#f1f4f6' : '#e5e8eb') } ]}>                                            
          <TouchableOpacity onPress={() => this.props.removeInv(uri)} >
            <FontAwesome name="times-circle" style={{ color: 'rgba(254, 27, 27, 1)', marginTop: 2 }} size={35}></FontAwesome>
          </TouchableOpacity>
        </Col>
      </Grid>      
    );
  }

}

const styles = StyleSheet.create({
  blurView: { 
    zIndex: 1, 
    height: '115%', 
    top: -85 
  },
  overlay: { 
    height: '100%', 
    width: '100%', 
    zIndex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: 'rgba(0, 0, 0, 0)', 
    position: 'absolute', 
    top: -20 
  },
  overlayText1: { 
    color: '#fff', 
    fontSize: 40, 
    letterSpacing: 1 
  },
  overlayText2: { 
    color: '#fff', 
    fontSize: 50, 
    letterSpacing: 2,
  },
  overlayDesc: { 
    color: '#fff', 
    fontSize: 16, 
    width: '100%',
    textAlign: 'justify',
    letterSpacing: 1,
  },
  takePhoto: { 
    width: '100%', 
    height: 60, 
    marginTop: 20, 
    alignItems: 'center', 
    /*justifyContent: 'center',*/

    borderWidth: 1, 
    borderColor: '#fedb1b', 
    flexDirection: 'row' ,
    borderRadius: 30
  },
  selectPhotos: { 
    width: '100%', 
    height: 60, 
    marginTop: 20, 
    alignItems: 'center', 
    /*justifyContent: 'center',*/

    borderWidth: 1, 
    borderColor: '#fefefe', 
    flexDirection: 'row' ,
    borderRadius: 30
  },

  photoButtonIcon: {
    marginLeft: 20
  },

  takePhotoText: {              
    color: '#fedb1b',
    fontSize: 20,
    letterSpacing: 2,
    height: 25,
    lineHeight: (Platform.OS == 'android' ? 25 : 30),
    textAlign: 'center',
    flex: 1,
    paddingRight: 20,
  },
  selectPhotoText: {                     
    color: '#fefefe',
    fontSize: 20,
    letterSpacing: 2,
    height: 25,
    lineHeight: (Platform.OS == 'android' ? 25 : 30),
    textAlign: 'center',
    flex: 1,
    paddingRight: 20,
  }, 
  imageCount: {              
    alignSelf: 'center',
    position: 'absolute',
    bottom: (Platform.OS === 'ios' ? 10 : 15),
    left: 20,
    zIndex: 1,
    width: 80
  },
  imageLengthWrapper: {              
    borderRadius: 50,
    position: 'absolute',
    bottom: 45,
    left: 35,
    backgroundColor: '#6fedce',
    padding: 5,
    paddingLeft: 15,
    paddingRight: 15,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  imagePlaceholder: {              
    height: 50, 
    width: 60,
    position: 'absolute',
    top: 15,
    left: 5,
    backgroundColor: '#565455',
    zIndex: 0
  },
  imagePreview: {              
    height: 50, 
    width: 60,
    zIndex: 1,
    top: 10,
  },
  imageLength: {              
    color: '#000',
    fontWeight: 'bold',
    fontSize: 20,
    height: 20,
    lineHeight: 25,
  },
  shutterIcon: { 
    alignSelf: 'center',
    position: 'absolute',
    bottom: 15,
    flex: 1,
  },
  shutter: { 
    width: 75, 
    height: 75, 
    position: 'absolute', 
    left: -3, 
    top: -2 
  },
  doneText: { 
    alignSelf: 'center',
    position: 'absolute',
    bottom: 25,
    right: 10,
    flex: 1,
    padding: 10,            
    flexDirection: 'row',
    alignItems: 'center',     
  },
  imageReview: {
    height: 115,
    width: 115
    
  },
  imageWrapper: {
  },
  minusIcon: {
    marginBottom: -23, 
    zIndex: 1,
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#34495e',
  },
  closeButton: {
    display: 'none',
    alignSelf: 'flex-end',
    height: 50,
    width: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 35,
    marginRight: 15,
    padding: 2
  },
  closeButton__text: {
    display: 'none', 
    backgroundColor: 'transparent',
    fontSize: 35,
    lineHeight: 35,
    color: '#000',
    textAlign: 'center',
  },
  reviewImageCol: { 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  reviewImageCol1: { 
    width: 50, 
    height: 50, 
    marginTop: 10, 
    marginBottom: 10 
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
    width: '110%',
    left: '-10%'
  }
});
