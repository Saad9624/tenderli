import {View, Text, SafeAreaView, Pressable} from 'react-native';
import React, {useEffect, useState} from 'react';
import styles from './styles';
import Stepper from '../stepper';
import {BreadCrumb, ProfileHeader} from '../../../components';
import MainCategory from '../mainCategory';
import SubCategories from '../subCategories';
import AddProductDetail from '../addProductDetail';
import RentalPrice from '../rentalPrice';
import ScheduleProduct from '../scheduleProduct';
import OperatorFee from '../productOperatorFee';
import AddDiscount from '../addDiscount';
import VerificationSystem from '../verification';
import VerifyCode from '../verifyCode';
import SucessScreen from '../successScreen';

const RentalSection = () => {
  const [count, setCount] = useState(9);
  const onBack = () => setCount(count == 0 ? count : count - 1);
  const onNext = () => setCount(count + 1);

  useEffect(() => {
    if (count > 8) {
    }
  }, []);
  return (
    <SafeAreaView style={styles.container}>
      <ProfileHeader saveAndExit={count != 9 && true} />
      {count != 9 && <Stepper count={count} />}

      {count == 0 && <MainCategory />}
      {count == 1 && <SubCategories />}
      {count == 2 && <AddProductDetail />}
      {count == 3 && <RentalPrice />}
      {count == 4 && <ScheduleProduct />}
      {count == 5 && <OperatorFee />}
      {count == 6 && <AddDiscount />}
      {count == 7 && <VerificationSystem />}
      {count == 8 && <VerifyCode />}
      {count == 9 && <SucessScreen />}

      {count != 9 && (
        <View style={styles.bottomSection}>
          <Pressable onPress={onBack}>
            <Text style={styles.backText}>Back</Text>
          </Pressable>

          <Pressable onPress={onNext} style={styles.nextBtn}>
            <Text style={styles.nextText}>Next</Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
};

export default RentalSection;
