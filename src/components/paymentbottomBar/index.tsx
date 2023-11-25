import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import {colors, fonts, images} from '../../utils';
import fontSize from '../../utils/fontSize';
import {WIDTH} from '../../utils/contants';
import {navigate} from '../../navigation/navigationService';

const PaymentBottomBar = ({isButton, bankCredit, entertab, onAddCredit}) => {
  return (
    <View>
      {bankCredit && (
        <View style={styles.pageView}>
          <Pressable style={styles.rowView}>
            <Image style={styles.imageView} source={images.landmark} />
            <Text style={styles.text}>Bank Transfer</Text>
          </Pressable>
          <Pressable onPress={onAddCredit} style={styles.rowView}>
            <Image style={styles.imageView} source={images.banknote} />
            <Text style={styles.text}>Credit or Debit Card</Text>
          </Pressable>
        </View>
      )}

      {isButton && (
        <Pressable style={styles.nextBtn}>
          <Text style={styles.selectText}>{isButton ? 'Next' : 'Select'}</Text>
        </Pressable>
      )}
      {entertab && (
        <View>
          <View style={styles.entertab}>
            <Text style={styles.entertext}>Enter a coupon code</Text>
          </View>
          <View style={styles.applybtn}>
            <Text style={styles.applytext}>Apply</Text>
          </View>
        </View>
      )}
    </View>
  );
};

export default PaymentBottomBar;

const styles = StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
  },
  rowView: {
    flexDirection: 'row',
    paddingVertical: 15,
    alignItems: 'center',
    width: WIDTH,
    paddingHorizontal: 20,
  },

  nextBtn: {
    backgroundColor: 'black',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    marginTop: 40,
    marginVertical: 20,
  },
  selectText: {
    color: 'white',
    padding: 10,
    paddingHorizontal: 40,
    fontFamily: fonts.semiBold,
    fontSize: fontSize.small,
  },
  imageView: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  text: {
    padding: 10,
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
  },
  entertab: {
    height: 49,
    width: 330,
    borderColor: colors.box,
    borderWidth: 1,
    borderRadius: 8,
    alignSelf: 'center',
    paddingHorizontal: 15,
    marginTop: 20,
    justifyContent: 'center',
  },
  entertext: {
    color: colors.gray3,
    fontFamily: fonts.medium,
    fontSize: fontSize.medium,
  },
  applytext: {
    color: colors.white,
    fontFamily: fonts.medium,
    fontSize: fontSize.medium,
  },
  applybtn: {
    height: 50,
    width: 330,
    backgroundColor: colors.blue,
    borderRadius: 8,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
});
