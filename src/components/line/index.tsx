import {StyleSheet, Text, View} from 'react-native';
import React from 'react';

const Line = ({style}) => {
  return <View style={[styles.line, style]} />;
};

export default Line;

const styles = StyleSheet.create({
  line: {
    backgroundColor: '#DCDCDC',
    height: 1,
    width: '100%',
  },
});
