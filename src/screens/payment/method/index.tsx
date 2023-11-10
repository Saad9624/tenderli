import React, { useState} from 'react';
import styles from './styles';
import {SafeAreaView, Text, View, Image} from 'react-native';
import {PaymentBottomBar, PaymentTitle, ProfileHeader} from '../../../components';
import {images} from '../../../utils';
const Method = () => {
  const [visitbility, setVisibility] = useState(false);

  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader />
      <PaymentTitle
        title="Payment Method"
        subTitle="Add payment method using our secure payment system, 
        then start using our services."
      />
      <View style={styles.addtab}>
        <Text style={styles.tabtext}>Add payment method</Text>
        <PaymentBottomBar
        isService
        setVisibility={setVisibility}
        visitbility={visitbility}
      />
      </View>
      <View style={styles.paymentdetail}>
        <Image style={styles.paymentsimage} source={images.Payment} />
        <Text style={styles.makeText}>Make all payments through Tenderely</Text>
        <Text style={styles.details}>
          Always pay and communicate through Tenderely to ensure you’re
          protected under our Terms of Service, Payments Terms of Service,
          cancellation and other safeguards.
        </Text>
        <Text style={styles.learn}>Learn More</Text>
      </View>
 
    </SafeAreaView>
  );
};

export default Method;
