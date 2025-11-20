import {View, Text, SafeAreaView, Pressable, ScrollView} from 'react-native';
import React, {useEffect, useState} from 'react';
import styles from './styles';
import {ProfileHeader} from '../../../components';
import StepCount from '../../../components/stepCount';
import ProvidingExperience from './providingExperience';
import ConsultancyPrice from './consultancyPrice';
import Availability from './availability';
import LocationMap from './locationMap';
import UploadImage from './uploadImage';
import EnteringCode from './enteringCode';
import AddingPhoneNumber from './addingPhoneNumber';
import Published from './published';
import {useDispatch, useSelector} from 'react-redux';
import {ServiceData, emptyServiceData} from '../../../container/counterSlice';
import Packages from './packages';
const UserServiceProvier = ({navigation}) => {
  const [count, setCount] = useState(0);
  const onBack = () => setCount(count == 0 ? count : count - 1);
  const dispatch = useDispatch();

  const serviceData = useSelector(ServiceData);
  // console.log('serviceData', serviceData);

  useEffect(() => {
    dispatch(emptyServiceData(null));
    if (count >= 7) {
      setTimeout(() => {
        navigation.goBack();
      }, 3000);
    }
  }, []);

  const onNext = () => {
    // console.log('serviceData', serviceData);
    // if (count == 0) {
    // }
    // setCount(count + 1);
  };

  // console.log('serviceData', serviceData);


  return (
    <SafeAreaView style={styles.container}>
      {count != 7 && <ProfileHeader centerheading="Providing Experience" />}
      {count != 7 && <StepCount count={count} />}
      <ScrollView style={{flex: 1}}>
        {count == 0 && <ProvidingExperience setCount={setCount} />}
        {count == 1 && <ConsultancyPrice setCount={setCount} />}
        {count == 1.5 && <Packages setCount={setCount} />}
        {count == 2 && <Availability setCount={setCount} />}
        {count == 3 && <LocationMap setCount={setCount} />}
        {count == 4 && <UploadImage setCount={setCount} />}
        {count == 5 && <AddingPhoneNumber setCount={setCount} />}
        {count == 6 && <EnteringCode setCount={setCount} />}
        {count == 7 && <Published />}
      </ScrollView>
      {/* {count != 7 && (
        <View style={styles.bottomSection}>
          <Pressable onPress={onBack}>
            <Text style={styles.backText}>Back</Text>
          </Pressable>

          <Pressable onPress={onNext} style={styles.nextBtn}>
            <Text style={styles.nextText}>Next</Text>
          </Pressable>
        </View>
      )} */}
    </SafeAreaView>
  );
};

export default UserServiceProvier;

export const NextBtn = ({onPress}) => {
  return (
    <Pressable onPress={onPress} style={styles.nextBtn}>
      <Text style={styles.nextText}>Next</Text>
    </Pressable>
  );
};
