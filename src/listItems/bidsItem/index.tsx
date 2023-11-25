import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {colors, fonts, images} from '../../utils';
import fontSize from '../../utils/fontSize';
import {navigate} from '../../navigation/navigationService';

const BidsItem = () => {
  return (
    <View style={styles.bidsContainer}>
      <View style={styles.userView}>
        <View style={styles.row}>
          <Image source={images.userSaad} style={styles.user} />
          <View>
            <Text style={styles.userName}>Alyana Malik</Text>
            <Text style={styles.role}>Finance Manager</Text>
          </View>
        </View>

        <Text style={styles.price}>$ 44.99</Text>
      </View>

      <View style={styles.rowJustified}>
        <Text style={styles.date}>Bid Date: 04/9/22</Text>
        <Pressable onPress={navigate('Chat')} style={styles.contactBtn}>
          <Text style={styles.contactText}>Contact</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default BidsItem;

const styles = StyleSheet.create({
  userView: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: 10,
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  bidsContainer: {
    borderColor: '#ECECEC',
    borderWidth: 1,
    marginHorizontal: 20,
    borderRadius: 5,
    marginTop: 10,
  },
  user: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
    borderRadius: 25,
    marginRight: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    color: colors.blue,
    fontFamily: fonts.extraBold,
    fontSize: fontSize.large,
  },
  contactBtn: {
    borderColor: 'black',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  rowJustified: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    margin: 10,
  },
  userName: {
    color: 'black',
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
  },
  role: {
    color: '#828282',
    fontFamily: fonts.medium,
    fontSize: fontSize.small,
    marginTop: 5,
  },
  date: {
    color: '#717171',
    fontFamily: fonts.regular,
    fontSize: fontSize.mini,
  },
  contactText: {
    color: 'black',
    padding: 5,
    paddingHorizontal: 10,
    fontFamily: fonts.medium,
    fontSize: fontSize.medium,
  },
});
