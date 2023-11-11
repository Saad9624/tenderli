import {View, Text, SafeAreaView, Image} from 'react-native';
import React from 'react';
import styles from './styles';
import {BreadCrumb, ProfileHeader} from '../../components';
import {images} from '../../utils';

const Notification = () => {
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: 'white'}}>
      <ProfileHeader />
      <BreadCrumb heading={'Notifications'} />
      <View style={styles.noNotificationView}>
        <Image source={images.bell} />
        <Text style={styles.noNotificationText}>No Notifications yet!</Text>
        <Text style={styles.des}>
          You’ve got a blank slate (for now). We’ll let you know when updates
          arrives.
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default Notification;
