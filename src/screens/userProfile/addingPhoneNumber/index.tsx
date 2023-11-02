import React from 'react';
import styles from './styles';
import {SafeAreaView} from 'react-native';
import {Input, ProfileHeader, UserProfilTab} from '../../../components';
import StepCount from '../../../components/stepCount';

const AddingPhoneNumber = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader mainheading="Providing Experience" />
      <StepCount />
      <Input notregister="(Not registered)"
          placeHolder="Add Phone Number"
          tabHeader="Phone Number "
        />

      <UserProfilTab text="Next" />
    </SafeAreaView>
  );
};

export default AddingPhoneNumber;