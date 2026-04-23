import React from 'react';
import {
  Modal,
  TouchableOpacity,
  StyleSheet,
  Platform,
  SafeAreaView,
  View
} from 'react-native';
import { isIphoneX } from 'react-native-iphone-x-helper';
import RNModal from 'react-native-modal';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaSpacer } from './Helper';

const HIT_SLOP = {top: 15, left: 15, right: 15, bottom: 15};

export class ModalComponent extends React.Component {

  constructor (props){
    super (props);
  }

  render (){
    const { animTyp, onDismiss, onShow, showModal, showPdf, type  } = this.props;
    
    switch (true) {
      case (type == 1):
        return (    
          <RNModal coverScreen={ true } style={{ margin: 0 }} isVisible={ showModal } animationIn={ 'slideInRight' } animationOut={ 'slideOutRight' }>
              <SafeAreaSpacer />
              <View style={{ flex: 1 }}>
                {this.props.hideClose ? null : <TouchableOpacity
                  hitSlop={HIT_SLOP}
                  style={[ styles.closeButton, { position: 'absolute' } ]}
                  onPress={this.props.closeModal}
                >
                  <Ionicons name={ 'ios-close' } size={ 32.5 } color={showPdf ? '#000' : '#fff'} />
                </TouchableOpacity>}
                <View style={{ flex: 1 }}>{this.props.children}</View>
              </View>
          </RNModal>
        )
        break
      case (type == 2):
        return (    
          <Modal
            onShow={ ev => onShow ? onShow() : {} }
            onDismiss={ ev => onDismiss ? onDismiss() : {} }
            animationType={ animTyp ? animTyp : 'slide' }
            transparent={ true }
            visible={ showModal }
            onRequestClose={() => {
            }}
            {...this.props}
          >
            <SafeAreaSpacer />
            {this.props.hideClose ? null : <TouchableOpacity
              hitSlop={HIT_SLOP}
              style={[ styles.closeButton, {position: 'absolute', top: (isIphoneX() ? 32.5 : (Platform.OS == 'android' ? 0 : 12)) } ]}
              onPress={this.props.closeModal}
            >
              {/*<FontAwesome name={'times'} style={[ styles.closeButton__text, {color: showPdf ? '#000' : '#fff'} ]} />*/}
              <Ionicons name={ 'ios-close' } size={ 32.5 } color={showPdf ? '#000' : '#fff'}  style={{ textAlign: 'center', width: 30, height: 30, padding: 0 }} />
            </TouchableOpacity>}

            {this.props.children}
          </Modal>
        )
        break
      default:
        return (    
          <Modal
            onShow={ ev => onShow ? onShow() : {} }
            onDismiss={ ev => onDismiss ? onDismiss() : {} }
            animationType={ animTyp ? animTyp : 'slide' }
            transparent={true}
            visible={ showModal }
            onRequestClose={() => {
            }}
            style={{ backgroundColor: '#000' }}
            {...this.props}
          >
            <SafeAreaSpacer />
            {this.props.hideClose ? null : <TouchableOpacity
              hitSlop={HIT_SLOP}
              style={[ styles.closeButton, {position: 'absolute', top: (isIphoneX() ? 32.5 : (Platform.OS == 'android' ? 0 : 12)) } ]}
              onPress={this.props.closeModal}
            >
              {/*<FontAwesome name={'times'} style={[ styles.closeButton__text, {color: showPdf ? '#000' : '#fff'} ]} />*/}
              <Ionicons name={ 'ios-close' } size={ 32.5 } color={showPdf ? '#000' : '#fff'}  style={{ textAlign: 'center', width: 30, height: 30, padding: 0 }} />
            </TouchableOpacity>}

            {this.props.children}
          </Modal>
        )
    }
    
  }

}

const styles = StyleSheet.create ({
  closeButton: {
    height: 50,
    width: 50,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 2,
    zIndex: 1
  }
});