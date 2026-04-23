import React from 'react';

// Custom Font Icon
import { createIconSet } from '@expo/vector-icons';
import fontAwesomeConfig from '../assets/fonts/FontAwesome.json';
const FontAwesomeIcon = createIconSet(fontAwesomeConfig, 'font-awesome', require('../assets/fonts/awesome/fa-light-300.ttf'));
const FontAwesomeIconSolid = createIconSet(fontAwesomeConfig, 'font-awesome-solid', require('../assets/fonts/awesome/fa-solid-900.ttf'));
const FontAwesomeIconRegular = createIconSet(fontAwesomeConfig, 'font-awesome-regular', require('../assets/fonts/awesome/fa-regular-400.ttf'));

export class FontAwesome extends React.Component {

  constructor (props) {
    super(props);
    this.state = {
    }
  }

  componentDidMount = async () => { }

  render() {      
    return <FontAwesomeIcon {...this.props} style={this.props.style} name={this.props.name} />
  }

}

export class FontAwesomeSolid extends React.Component {

  constructor (props) {
    super(props);
    this.state = {
    }
  }

  componentDidMount = async () => { }

  render() {
    return <FontAwesomeIconSolid {...this.props} style={this.props.style} name={this.props.name} />
  }

}

export class FontAwesomeRegular extends React.Component {

  constructor (props) {
    super(props);
    this.state = {
    }
  }

  componentDidMount = async () => { }

  render() {
    return <FontAwesomeIconRegular {...this.props} style={this.props.style} name={this.props.name} />
  }

}
