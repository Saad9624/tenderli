import {StyleSheet, TouchableOpacity} from 'react-native';
import React from 'react';
import {colors} from '../../utils';

export const ActiveDot = ({color, moveToIndex}: any) => (
  <TouchableOpacity
    onPress={moveToIndex}
    style={[styles.activeDot]}></TouchableOpacity>
);

export const DeActiveDot = ({color, moveToIndex}: any) => (
  <TouchableOpacity
    onPress={moveToIndex}
    style={[
      styles.black,
      {backgroundColor: '#D9D9D9', borderWidth: 0},
    ]}></TouchableOpacity>
);

const styles = StyleSheet.create({
  dot: {
    backgroundColor: 'white',
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  deActivedot: {
    backgroundColor: 'white',
    width: 6,
    height: 6,
    borderRadius: 3,
    marginHorizontal: 2,
  },
  black: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderRadius: 5,
    width: 8,
    height: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 2,
  },
  activeDot: {
    backgroundColor: colors.blue,
    width: 10,
    height: 10,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 2,
  },
});
