import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import {colors, fonts, images} from '../../utils';
import fontSize from '../../utils/fontSize';

const CardDetials = () => {
  const [selected, setSelected] = useState('');

  return (
    <View>
      <View style={styles.carddetailbox}>
        <Text style={styles.cardtext}>Card Number</Text>
        <Text style={styles.numbers}>0000 0000 0000 000</Text>
      </View>
      <View style={{flexDirection: 'row', marginTop: 10}}>
        <View style={styles.userExp}>
          <Text style={styles.cardtext}>Expiration</Text>
          <Text style={styles.numbers}>MM/YY</Text>
        </View>
        <View style={styles.userExp}>
          <Text style={styles.cardtext}>CVV</Text>
          <Text style={styles.numbers}>123</Text>
        </View>
      </View>
      <View style={styles.carddetailbox}>
        <Text style={styles.cardtext}>Post Code</Text>
        <Text style={styles.numbers}>Enter Code</Text>
      </View>
      <View style={styles.carddetailbox}>
        <Text style={styles.cardtext}>Country / region</Text>
        <Text style={styles.numbers}>Pakistan</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.cancel}>Cancel</Text>
        <View style={styles.donebtn}>
          <Text style={styles.done}>Done</Text>
        </View>
      </View>
    </View>
  );
};

export default CardDetials;
const styles = StyleSheet.create({
  carddetailbox: {
    height: 65,
    width: 330,
    borderColor: colors.box,
    borderWidth: 1,
    borderRadius: 8,
    alignSelf: 'center',
    marginTop: 20,
    paddingHorizontal: 20,
    padding: 8,
  },
  cardtext: {
    fontFamily: fonts.medium,
    fontSize: fontSize.small,
    color: colors.black,
  },
  numbers: {
    fontFamily: fonts.medium,
    fontSize: fontSize.large,
    color: colors.lightgrey,
  },
  expiration: {
    fontFamily: fonts.medium,
    fontSize: fontSize.small,
    color: colors.black,
  },
  userExp: {
    height: 65,
    width: 160,
    borderColor: colors.box,
    borderWidth: 1,
    borderRadius: 8,
    margin: 5,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  cancel: {
    fontFamily: fonts.bold,
    fontSize: fontSize.large,
    color: colors.black,
  },
  donebtn: {
    height: 50,
    width: 110,
    backgroundColor: colors.lightBlack,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 40,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  done: {
    fontFamily: fonts.bold,
    fontSize: fontSize.large,
    color: colors.white,
  },
});
