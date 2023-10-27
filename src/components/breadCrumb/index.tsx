import React from 'react';
import {View, Text, } from 'react-native';
import styles from './styles';

const BreadCrum = ({heading}) => {
  return (
    <View style={styles.headingView}>
        <Text style={styles.headingText}>{heading}</Text>
    </View>

    );
};

export default BreadCrum;