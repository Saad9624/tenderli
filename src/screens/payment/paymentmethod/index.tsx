import React, {useState} from 'react';
import styles from './styles';
import {SafeAreaView, Text, View, Image, Pressable} from 'react-native';
import {
  PaymentBottomBar,
  PaymentTitle,
  ProfileHeader,
  CardDetials,
  BreadCrumb,
} from '../../../components';
import {images} from '../../../utils';
import {BottomSheet} from '../../../common';
import {navigate} from '../../../navigation/navigationService';

const PaymentMethod = ({navigation}) => {
  const [visiblity, setVisibility] = useState(false);
  const toggleModal = () => setVisibility(!visiblity);

  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader />
      <BreadCrumb h1 heading={'Payment Method'} />
      <Text style={styles.headLine}>
        Add payment method using our secure payment system, then start using our
        services.
      </Text>

      <Pressable onPress={toggleModal} style={styles.addtab}>
        <Text style={styles.tabtext}>Add payment method</Text>
      </Pressable>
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

      <BottomSheet
        heading="Pay with"
        visiblity={visiblity}
        setVisibility={toggleModal}
        children={
          <PaymentBottomBar
            onAddCredit={() => {
              toggleModal();
              setTimeout(() => {
                // navigate('CardDetials');
                navigation.navigate('CardDetials');
                console.log('adasdsd');
              }, 1000);
            }}
            bankCredit
          />
        }
      />
      {/* <BottomSheet
        heading="Add card details"
        visiblity={visiblity}
        setVisibility={toggleModal}
        children={<CardDetials />}
      /> */}
    </SafeAreaView>
  );
};

export default PaymentMethod;
