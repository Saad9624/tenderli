import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, View} from 'react-native';
import {Input, ProfileHeader, UserProfilTab} from '../../../components';
import {images} from '../../../utils';
import StepCount from '../../../components/stepCount';

const NotificationSettings = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader mainheading="Providing Experience" />
      <StepCount />
      <UserProfilTab text="Next" />
    </SafeAreaView>
  );
};

export default NotificationSettings;