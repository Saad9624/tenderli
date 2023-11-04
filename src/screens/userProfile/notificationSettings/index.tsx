import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, View} from 'react-native';
import {ProfileHeader} from '../../../components';
import BreadCrum from '../../../components/breadCrumb';
import {data} from './constant';
import {FlatList} from 'react-native';

const renderSetting = ({item}) => {
  return (
    <View style={styles.rowview}>
      <View style={styles.column}>
        <Text style={styles.policyitem}>{item.accountinfo}</Text>
        <Text style={styles.email}>{item.detail}S</Text>
      </View>
      <Text style={styles.edit}>Edit</Text>
    </View>
  );
};

const NotificationSettings = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader mainheading="Notification Settings" />
      <BreadCrum heading="Account activity and policies" />
      <Text style={styles.details}>
        {' '}
        Confirm your bookings and account activity, and learn about important
        Tenderely policies.
      </Text>

      <FlatList data={data} renderItem={renderSetting} />
    </SafeAreaView>
  );
};

export default NotificationSettings;
