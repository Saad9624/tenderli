import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, View, Image} from 'react-native';
import {
  LocationComponent,
  ProfileHeader,
  UserBottomTab,
} from '../../../../components';
import {colors, images} from '../../../../utils';
import StepCount from '../../../../components/stepCount';
import {NewInput} from '../../../../common';

const LocationMap = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <View style={styles.row1}>
        <NewInput
          containerStyle={styles.input}
          dropdown
          header="Country"
          placeHolder={'select '}
        />
        <NewInput
          containerStyle={styles.input}
          dropdown
          header="City"
          placeHolder={'select '}
        />
      </View>
      <LocationComponent style={styles.locationMap} showLocation={false} />
    </SafeAreaView>
  );
};

export default LocationMap;
