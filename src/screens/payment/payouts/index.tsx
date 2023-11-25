import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, View, Image, Pressable} from 'react-native';
import {PaymentTitle, ProfileHeader} from '../../../components';
import BreadCrum from '../../../components/breadCrumb';
import {images} from '../../../utils';
import {data} from './constant';
import {FlatList} from 'react-native';
import {navigate} from '../../../navigation/navigationService';

const renderItem = ({item}) => {
  return (
    <Pressable onPress={navigate(item.route)} style={styles.paymentView}>
      <Text style={styles.text}>{item.payments}</Text>
      <Image style={styles.arrow} source={images.chevronRight} />
    </Pressable>
  );
};

const Payouts = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader usd />
      <PaymentTitle title="Payments & Payouts" />
      <FlatList data={data} renderItem={renderItem} />
    </SafeAreaView>
  );
};

export default Payouts;
