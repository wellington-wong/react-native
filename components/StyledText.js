import React from 'react';
import { Text } from 'react-native';

export class AcuminProCondensed extends React.Component {
  render() {
    return <Text {...this.props} style={[this.props.style, { fontFamily: 'acumin-pro-condensed' }]} />;
  }
}

export class AcuminProCondensedMedium extends React.Component {
  render() {
    return <Text {...this.props} style={[this.props.style, { fontFamily: 'acumin-pro-condensed-medium' }]} />;
  }
}

export class AcuminProCondensedBold extends React.Component {
  render() {
    return <Text {...this.props} style={[this.props.style, { fontFamily: 'acumin-pro-condensed-bold' }]} />;
  }
}

export class AcuminProCondensedLight extends React.Component {
  render() {
    return <Text {...this.props} style={[this.props.style, { fontFamily: 'acumin-pro-condensed-light' }]} />;
  }
}

export class AcuminProCondensedSemiBold extends React.Component {
  render() {
    return <Text {...this.props} style={[this.props.style, { fontFamily: 'acumin-pro-condensed-semi-bold' }]} />;
  }
}

export class AcuminProCondensedBlack extends React.Component {
  render() {
    return <Text {...this.props} style={[this.props.style, { fontFamily: 'acumin-pro-condensed-black' }]} />;
  }
}

export class AcuminProCondensedExtraLight extends React.Component {
  render() {
    return <Text {...this.props} style={[this.props.style, { fontFamily: 'acumin-pro-condensed-extra-light' }]} />;
  }
}

export class MonoText extends React.Component {
  render() {
    return <Text {...this.props} style={[this.props.style, { fontFamily: 'space-mono' }]} />;
  }
}