import React, {useEffect, useState} from 'react';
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
import {useDispatch} from 'react-redux';
import {NextBtn} from '..';
import {updateServiceData} from '../../../../container/counterSlice';
import GetLocation from 'react-native-get-location';

const LocationMap = ({setCount}) => {
  const dispatch = useDispatch();
  const [info, setInfo] = useState({
    country: '',
    city: '',
    lat: 0,
    long: 0,
    location: '',
  });

  useEffect(() => {
    if (info.city && info.country) {
      setInfo({
        ...info,
        location: info.city + ' ' + info.country,
      });
    }
  }, [info.city]);

  const handleNext = () => {
    if (info.country == '') return alert('Enter Country');
    if (info.city == '') return alert('Enter City');

    setInfo({
      ...info,
      location: info.city + ' ' + info.country,
    });
    console.log('info', info);
    dispatch(updateServiceData(info));
    setCount(4);
  };

  const handleChange = (key: string) => (value: string) => {
    setInfo(prevInfo => ({
      ...prevInfo,
      [key]: value,
    }));
  };

  const getLocation = e => {
    setInfo({
      ...info,
      lat: e.latitude,
      long: e.longitude,
    });
  };

  return (
    <SafeAreaView style={styles.pageView}>
      <View style={styles.row1}>
        <NewInput
          onChangeText={handleChange('country')}
          containerStyle={styles.input}
          // dropdown
          header="Country"
          placeHolder={'Enter country'}
        />
        <NewInput
          onChangeText={handleChange('city')}
          containerStyle={styles.input}
          // dropdown
          header="City"
          placeHolder={'Enter City'}
        />
      </View>
      <LocationComponent
        getLoc={getLocation}
        style={styles.locationMap}
        showLocation={false}
      />

      <NextBtn onPress={handleNext} />
    </SafeAreaView>
  );
};

export default LocationMap;
