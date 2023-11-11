import React from 'react';
import {View, Text, StyleSheet, Image} from 'react-native';
import {colors, fonts, images} from '../../../utils';
import fontSize from '../../../utils/fontSize';
import {normalize} from '../../../utils/contants';
import {data} from '../../../components/stepCount/constant';

const Stepper = ({isProfile, count}) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        margin: 20,
        marginBottom: 30,
        alignSelf: 'center',
      }}>
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((item, index) => {
        const circleStyle =
          count >= index ? styles.circle : styles.transparentCircle;
        return (
          <View key={item} style={styles.stepCountView}>
            <View
              style={{
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: 10,
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginHorizontal: 5,
                }}>
                <View style={circleStyle}></View>
              </View>
            </View>
          </View>
        );
      })}
    </View>
  );
};

export default Stepper;

const styles = StyleSheet.create({
  stepCountView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  circle: {
    height: 10,
    width: '100%',
    borderRadius: 15,
    backgroundColor: colors.blue,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginHorizontal: 10,
  },
  transparentCircle: {
    height: 10,
    width: '100%',
    borderRadius: 15,
    borderColor: 'black',
    backgroundColor: '#EFEFEF',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginHorizontal: 10,
  },
  numbers: {
    fontFamily: fonts.medium,
    fontSize: 8,
    color: colors.white,
  },
  transparentNumbers: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
    color: '#828282',
  },
  line: {
    backgroundColor: '#D9D9D9',
    height: 4,
    width: undefined,
    flex: 1,
  },
  transparentLine: {
    backgroundColor: 'transparent',
    height: 1,
    width: undefined,
    flex: 1,
  },
  currentItem: {
    fontSize: normalize(8),
    fontFamily: fonts.medium,
    color: 'black',
    marginTop: 5,
  },
  tick: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
  },
});
