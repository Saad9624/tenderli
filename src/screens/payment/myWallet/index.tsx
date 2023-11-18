import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, View, Image, ScrollView} from 'react-native';
import {Line, PaymentTitle, ProfileHeader} from '../../../components';
import {images} from '../../../utils';
import BreadCrum from '../../../components/breadCrumb';
import {data} from './constant';
import {FlatList} from 'react-native';

const renderItem = ({item}) => {
  return (
    <View style={styles.amountandDate}>
      <View style={styles.banksview}>
        <Text style={[styles.date, {marginLeft: 0}]}>{item.date}</Text>
        <Text style={styles.date}>New Project Title</Text>
      </View>
      <View style={styles.tabandrates}>
        <View style={styles.recivedbox}>
          <Text style={styles.recvtext}>Received</Text>
        </View>
        <Text style={styles.rate}>{item.charges}</Text>
      </View>
    </View>
  );
};
const MyWallet = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader />
      <ScrollView>
        <PaymentTitle
          title="My Wallet"
          subTitle="Add coupon codes to
         get discounts on rental experiences and services."
        />
        <BreadCrum h3 heading="Available Funds" />
        <View style={styles.fundsView}>
          <View style={styles.rowView}>
            <Text style={styles.currentbalnc}>Current Balance</Text>
            <View style={styles.withdrawbox}>
              <Text style={styles.withdrawtext}>Withdraw Balance</Text>
            </View>
          </View>
          <View style={styles.rowView}>
            <Text style={styles.funds}>$ 120.00</Text>
            <Text style={styles.manage}>Manage Payout methods</Text>
          </View>
        </View>
        <BreadCrum h3 heading="Future Payments" />
        <View style={styles.paymentView}>
          <View style={styles.rowView}>
            <Text style={styles.currentbalnc}>Payment being cleared</Text>
            <Text style={styles.manage}>2 Payments</Text>
          </View>
          <Text style={styles.charges}>$ 450.00</Text>
          <Line />
          <View style={styles.rowView}>
            <Text style={styles.currentbalnc}>Payment for active projects</Text>
            <Text style={styles.manage}>Coming soon</Text>
          </View>
          <Text style={styles.charges}>-</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.withdrawl}>Withdrawal :</Text>

          <View style={styles.banksview}>
            <View style={styles.paypalbox}>
              <Image style={styles.imageview} source={images.paypal} />
              <Text style={styles.banks}>Pay Pal </Text>
            </View>
            <View style={styles.banktransfr}>
              <Image style={styles.imageview} source={images.bank} />
              <Text style={styles.banks}>Bank Transfer</Text>
            </View>
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.banksview}>
            <Text style={styles.withdrawl}>Date:</Text>
            <View style={styles.datetab}>
              <Text style={styles.banks}>Last 3 Months</Text>
              <Image style={styles.arrowimage} source={images.action} />
            </View>
          </View>
          <View style={styles.banksview}>
            <Text style={styles.withdrawl}>Status:</Text>
            <View style={styles.recivedtab}>
              <Text style={styles.banks}>Received</Text>
              <Image style={styles.arrowimage} source={images.action} />
            </View>
          </View>
        </View>
        <View style={styles.amountsView}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Text style={styles.text}>Date</Text>
            <Text style={styles.title}>Title</Text>
          </View>
          <View style={styles.statusAmountiew}>
            <Text style={styles.Status}>Status</Text>
            <Text style={styles.amount}>Amount</Text>
          </View>
        </View>
        <FlatList
          contentContainerStyle={{marginHorizontal: 20}}
          data={data}
          renderItem={renderItem}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default MyWallet;
