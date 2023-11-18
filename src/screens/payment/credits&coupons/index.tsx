import React, {useState} from 'react';
import styles from './styles';
import {SafeAreaView, Text, View, Pressable} from 'react-native';
import {
  PaymentTitle,
  ProfileHeader,
  PaymentBottomBar,
  TransactionHistoryBar,
} from '../../../components';
import BreadCrum from '../../../components/breadCrumb';
import {BottomSheet} from '../../../common';

const CreditsCoupons = () => {
  const [visiblity, setVisibility] = useState(false);
  const toggleModal = () => setVisibility(!visiblity);
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader />
      <View style={{paddingHorizontal: 5}}>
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
        <Pressable onPress={toggleModal} style={styles.addtab}>
          <Text style={styles.tabtext}>Add coupons</Text>
        </Pressable>
      </View>

      <BottomSheet
        heading="Coupons"
        visiblity={visiblity}
        setVisibility={toggleModal}
        children={<PaymentBottomBar entertab />}
      />
    </SafeAreaView>
  );
};

export default CreditsCoupons;
