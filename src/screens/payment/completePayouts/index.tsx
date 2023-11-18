import React from 'react';
import styles from './styles';
import {Text, View, Pressable, Image, SafeAreaView} from 'react-native';
import {FlatList} from 'react-native';
import {images} from '../../../utils';
import {ProfileHeader} from '../../../components';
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

const CompletePayouts = () => {
  return (
    <SafeAreaView style={styles.pageview}>
      <ProfileHeader
        showClose
        heading={'Transaction History'}
        showBottomBorder
      />
      <Pressable style={styles.row}>
        <Text style={styles.compltetext}>Completed payouts</Text>
        <Text style={styles.upcomingtext}>Upcoming payouts</Text>
      </Pressable>
      <Pressable style={styles.linegrey}>
        <View style={styles.blueline}></View>
      </Pressable>
      <Text style={styles.notrans}>No completed transactions</Text>
      <FlatList renderItem={renderhistory} data={rentItems} />
    </SafeAreaView>
  );
};

export default CompletePayouts;
