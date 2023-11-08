import React from 'react';
import {View, Text, StyleSheet, Image} from 'react-native';
import {colors, fonts, images} from '../../utils';
import {data} from './constant';
import {normalize} from '../../utils/contants';
import fontSize from '../../utils/fontSize';

const StepCount = ({isProfile}) => {
  const count = 0;
  return (
    <View
      style={{
        flexDirection: 'row',
        margin: 20,
        marginBottom: 30,
        alignSelf: 'center',
      }}>
      {data.map((item, index) => {
        const circleStyle =
          count >= index ? styles.circle : styles.transparentCircle;
        const circleNumber =
          count >= index ? styles.numbers : styles.transparentNumbers;

        return (
          <View key={item.numbers} style={styles.stepCountView}>
            <View
              style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                {index != 0 ? (
                  <View style={styles.line} />
                ) : (
                  <View style={styles.transparentLine} />
                )}
                <View style={circleStyle}>
                  {count >= index ? (
                    <Image style={styles.tick} source={images.tick} />
                  ) : (
                    <Text style={circleNumber}>{item?.numbers}</Text>
                  )}
                </View>
                {index != data.length - 1 ? (
                  <View style={styles.line} />
                ) : (
                  <View style={styles.transparentLine} />
                )}
              </View>

              <Text style={styles.currentItem}>{item.text}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
};

export default StepCount;

const styles = StyleSheet.create({
  stepCountView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  circle: {
    height: 30,
    width: 30,
    borderRadius: 15,
    backgroundColor: colors.blue,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginHorizontal: 5,
  },
  transparentCircle: {
    height: 30,
    width: 30,
    borderRadius: 15,
    borderColor: 'black',
    backgroundColor: '#D9D9D9',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginHorizontal: 5,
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
