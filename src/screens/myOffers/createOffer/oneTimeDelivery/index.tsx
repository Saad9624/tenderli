import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {fonts, images} from '../../../../utils';
import fontSize from '../../../../utils/fontSize';

const OneTimeDelivery = () => {
  const DeliveryOption = ({heading, dropDownValue}) => {
    return (
      <View style={styles.eachRow}>
        <Text style={styles.optionText}>{heading}</Text>
        <Pressable style={styles.dropDownArea}>
          <Text style={styles.dropDownValue}>{dropDownValue}</Text>
          <Image style={styles.dropDown} source={images.downArrow} />
        </Pressable>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <DeliveryOption heading="Currency" dropDownValue="USD" />
      <DeliveryOption heading="Total Offer Amount" dropDownValue="$ 50" />
      <DeliveryOption heading="Delivery Time" dropDownValue="2 Days" />
    </View>
  );
};

export default OneTimeDelivery;

const styles = StyleSheet.create({
  container: {
    borderColor: '#EFEFEF',
    borderWidth: 1,
    marginHorizontal: 20,
    marginVertical: 20,
    borderTopRightRadius: 5,
    borderTopLeftRadius: 5,
  },
  eachRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    borderTopWidth: 1,
    borderTopColor: '#EFEFEF',
  },
  optionText: {
    flex: 1.5,
    fontFamily: fonts.regular,
    color: 'black',
    fontSize: fontSize.small,
  },
  dropDownArea: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    padding: 10,
    marginVertical: 10,
    flex: 1,
    justifyContent: 'space-between',
    borderRadius: 5,
  },
  dropDownValue: {
    color: '#828282',
    fontFamily: fonts.semiBold,
    fontSize: fontSize.small,
  },
  dropDown: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
});
