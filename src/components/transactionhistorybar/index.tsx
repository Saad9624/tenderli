import {Pressable, StyleSheet, Text, View, Image} from 'react-native';
import React, {useState} from 'react';
import {colors, fonts, images} from '../../utils';
import fontSize from '../../utils/fontSize';
import {FlatList} from 'react-native';
const rentItems = [
  {
    date: 'Dec 31,2022',
    charges: '$ 780.00',
    payout: 'Rent House Payout',
    image: images.renthouse,
  },

  {
    date: 'Oct 16,2022',
    charges: '$ 440.00',
    payout: 'Equipment Payout',
    image: images.laptop,
  },
];

const renderhistory = ({item}) => {
  return (
    <View style={styles.borderView}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          paddingVertical: 10,
        }}>
        <Text style={styles.date}>{item.date}</Text>
        <Text style={styles.rates}>{item.charges}</Text>
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: 15,
        }}>
        <View>
          <Text style={styles.rent}>{item.payout}</Text>
          <Text style={styles.location}>TKHA152 Jescia Hault Garden Land</Text>
        </View>
        <Image style={styles.image} source={item.image} />
      </View>
    </View>
  );
};
const TransactionHistoryBar = ({history}) => {
  return (
    <View style={styles.pageview}>
      <Pressable style={styles.row}>
        <Text style={styles.compltetext}>Completed payouts</Text>
        <Text style={styles.upcomingtext}>Upcoming payouts</Text>
      </Pressable>
      <Pressable style={styles.linegrey}>
        <View style={styles.blueline}></View>
      </Pressable>
      <Text style={styles.notrans}>No completed transactions</Text>
      {history && <FlatList renderItem={renderhistory} data={rentItems} />}
    </View>
  );
};

export default TransactionHistoryBar;
const styles = StyleSheet.create({
  pageview: {
    backgroundColor: colors.white,
    marginTop:20
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 20,
    justifyContent: 'space-between',
    width: '90%',
  },
  compltetext: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.large,
    color: colors.blue,
  },
  upcomingtext: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.large,
    color: colors.black,
  },
  notrans: {
    fontFamily: fonts.medium,
    fontSize: fontSize.medium,
    color: colors.gray3,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  linegrey: {
    width: 330,
    height: 3,
    backgroundColor: colors.box,
  },
  blueline: {
    width: '50%',
    backgroundColor: colors.blue,
    height: 3,
  },
  borderView: {
    height: 120,
    width: 330,
    borderColor: colors.jobrequest,
    borderWidth: 1,
    borderRadius: 15,
    alignSelf: 'center',
    paddingHorizontal: 20,
    margin: 10,
  },
  date: {
    color: colors.black,
    fontFamily: fonts.semiBold,
    fontSize: fontSize.large,
  },
  rates: {
    color: colors.blue,
    fontFamily: fonts.bold,
    fontSize: fontSize.large,
  },
  rent: {
    color: colors.lightgrey,
    fontFamily: fonts.medium,
    fontSize: fontSize.medium,
    paddingVertical: 5,
  },
  location: {
    color: colors.black,
    fontFamily: fonts.medium,
    fontSize: fontSize.medium,
  },
  image: {
    height: 49,
    width: 69,
    resizeMode: 'contain',
  },
});
