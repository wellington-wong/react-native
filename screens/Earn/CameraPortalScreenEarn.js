import React from 'react'
import {
    View,
    StatusBar
} from 'react-native';
import { Constants } from 'expo';
import { CameraPortalPoints } from '../../components/Earn/CameraPortalPoints';
import { CameraPortalRebates } from '../../components/Earn/CameraPortalRebates';
import { isIphoneX } from 'react-native-iphone-x-helper';

export class CameraPortalScreenEarn extends React.Component
{
    constructor(props) {
        super(props)

        this.state = {
            navigationVisible: true,
            borderTopWidth: 0
        }
    }

    componentDidMount = async () => { }

    _toggleClose = () => {  }

    _toggleModal = () => {  }

    _setNavigationVisible = (visibility) => {
        this.setState({navigationVisible: visibility})
    }

    _borderTopWidth = (int) => {
        this.setState({
            borderTopWidth: int
        });    
    }

    render() {
        const {borderTopWidth} = this.state;
        const { goBack, _goToHome, type, _success } = this.props;

        return <View style={{flex: 1, borderTopColor: '#18191a'}}>
            { type ? <CameraPortalRebates navigation={this.props.navigation} goBack={ goBack } _goToHome={ _goToHome }
            toggleModal={this._toggleModal} toggleClose={this._toggleClose} _success={ _success }
            setNavigationVisible={this._setNavigationVisible} borderTopWidth={this._borderTopWidth} />
            : <CameraPortalPoints navigation={this.props.navigation} goBack={ goBack } _goToHome={ _goToHome }
            toggleModal={this._toggleModal} toggleClose={this._toggleClose} 
            setNavigationVisible={this._setNavigationVisible} borderTopWidth={this._borderTopWidth} /> }
        </View>
    }

    startInterval = () => {    
      this.interval = setInterval(() => {
        this.notifications._check();
      }, Constants.expoConfig.extra.notification.interval);
    };
}
