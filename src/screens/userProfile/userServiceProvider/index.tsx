import {View, Text, SafeAreaView, Pressable} from 'react-native';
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
const UserServiceProvier = () => {
  const [count, setCount] = useState(0);
  const onBack = () => setCount(count == 0 ? count : count - 1);
  const onNext = () => setCount(count + 1);

  useEffect(() => {
    if (count > 8) {
    }
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ProfileHeader centerheading="Providing Experience" />
      {count != 7 && <StepCount count={count} />}

      {count == 0 && <ProvidingExperience />}
      {count == 1 && <ConsultancyPrice />}
      {count == 2 && <Availability />}
      {count == 3 && <LocationMap />}
      {count == 4 && <UploadImage />}
      {count == 5 && <AddingPhoneNumber />}
      {count == 6 && <EnteringCode />}
      {count == 7 && <Published />}

      {count != 7 && (
        <View style={styles.bottomSection}>
          <Pressable onPress={onBack}>
            {/* <Text style={styles.backText}>Back</Text> */}
          </Pressable>

          <Pressable onPress={onNext} style={styles.nextBtn}>
            <Text style={styles.nextText}>Next</Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
};

export default UserServiceProvier;
