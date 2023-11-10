import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, View, Image} from 'react-native';
import {PaymentTitle, ProfileHeader} from '../../../components';
import BreadCrum from '../../../components/breadCrumb';
import {images} from '../../../utils';
const CreditsCoupons = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader />
      <PaymentTitle
        title="Credit & Coupons"
        subTitle="Add coupon codes to get discounts
         on rental experiences and services."
      />
      <BreadCrum heading="Coupons" />

      <View style={styles.couponView}>
        <Text style={styles.coupons}>Your Coupons</Text>
        <Text style={styles.number}>0</Text>
      </View>
      <View style={styles.addtab}>
        <Text style={styles.tabtext}>Add coupons</Text>
      </View>
    </SafeAreaView>
  );
};

export default CreditsCoupons;
