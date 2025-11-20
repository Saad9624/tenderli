import React, {useEffect, useState} from 'react';
import {Pressable, SafeAreaView, ScrollView, Text, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {getRentalCategories, SAVE_HOUSE_RENTAL} from '../../../api/api';
import {Loader, ProfileHeader} from '../../../components';
import {
  RentalModule,
  USER,
  updateRentalModule,
} from '../../../container/counterSlice';
import AddDiscount from '../addDiscount';
import AddProductDetail from '../addProductDetail';
import Amentites from '../amenities';
import MainCategory from '../mainCategory';
import OperatorFee from '../productOperatorFee';
import RentalPrice from '../rentalPrice';
import ScheduleProduct from '../scheduleProduct';
import Stepper from '../stepper';
import SubCategories from '../subCategories';
import SucessScreen from '../successScreen';
import VerificationSystem from '../verification';
import VerifyCode from '../verifyCode';
import styles from './styles';

const RentalSection = () => {
  const [count, setCount] = useState(0);

  const [cat, setCat] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const [subCategory, setSubCat] = useState([]);
  const rentalModule = useSelector(RentalModule);
  const dispatch = useDispatch();
  const user = useSelector(USER);

  const onBack = () => setCount(count == 0 ? count : count - 1);
  const onNext = () => {
    if (count == 0) {
      if (!subCategory.length) return alert('Select Category');
    }
    if (count == 1) {
      if (!rentalModule?.subcategoryId) return alert('Select Sub Category');
    }
    if (count == 1 && rentalModule.categoryType != 'House Rental') {
      setCount(count + 2);
      return;
    }

    if (count == 2 && rentalModule.categoryType == 'House Rental') {
      if (!rentalModule?.guestCounts) return alert('Enter Guest Count');
      if (!rentalModule?.bedRoomsCounts) return alert('Enter Bed Room Count');
      if (!rentalModule?.BedsCounts) return alert('Enter Bed Count');
      if (!rentalModule?.BahtroomCounts) return alert('Enter Bathroom Count');
    }
    if (count == 3) {
      if (!rentalModule?.productImages?.length)
        return alert('Add Product Images');
      if (!rentalModule?.productName) return alert('Enter  Product Name');
      if (!rentalModule?.productDescription)
        return alert('Enter  Product Description');
      if (!rentalModule?.location) return alert('Enter Location');
      if (!rentalModule?.country) return alert('Enter Country');
      if (!rentalModule?.city) return alert('Enter City');
      if (!rentalModule?.brandName) return alert('Enter Brand Name');
      if (!rentalModule?.Model) return alert('Enter Model');
      if (!rentalModule?.productionYear) return alert('Enter productionYear');
    }
    if (count == 4 && !rentalModule?.basePrice) {
      if (!rentalModule?.basePrice && rentalModule?.basePrice != 0)
        return alert('Select Base Price');
    }
    if (count == 4 && rentalModule.categoryType == 'House Rental') {
      setCount(count + 3);
      return;
    }
    if (count == 5) {
      if (!rentalModule?.date) return alert('Select Date');
      if (!rentalModule?.startTime) return alert('Select StartTime');
      if (!rentalModule?.endTime) return alert('Select End Time');
    }
    if (count == 6) {
      if (!rentalModule?.rentalDuration) return alert('Select Rental Duration');
    }
    if (count == 7) {
      if (!rentalModule?.dicountRate) return alert('Select Discount');
    }

    if (count == 8) {
      postHouseRental();
    }

    setCount(count + 1);
  };

  console.log('ren', rentalModule);

  const postHouseRental = async () => {
    const url =
      rentalModule.categoryType == 'House Rental'
        ? 'rental/house-rental'
        : rentalModule.categoryType == 'Vehicle Rental'
        ? 'rental/vehicle-rental'
        : 'rental/equipmental-rental';

    setLoading(true);
    SAVE_HOUSE_RENTAL(rentalModule, '', url)
      .then(res => {
        console.log('res', res?.data);
        setLoading(false);
      })
      .catch(er => {
        console.log('err', er);
      });
  };

  useEffect(() => {
    getCategories();
  }, []);

  const getCategories = () => {
    setLoading(true);
    getRentalCategories().then(res => {
      if (res?.data) {
        setCat(res.data);
      }
      setLoading(false);
    });
  };

  useEffect(() => {
    if (count == 8) {
      postHouseRental();
    }
  }, [count]);

  const getSelectedSubCategory = e => {
    const info = {
      categoryType: e[0]?.rentalCategoryName,
      categoryId: e[0]?._id,
    };
    dispatch(updateRentalModule(info));
    setSubCat(e);
    dispatch(updateRentalModule({userId: user._id}));
  };
  return (
    <SafeAreaView style={styles.container}>
      {count !== 8 && (
        <ProfileHeader
        // saveAndExit={count != 8 && true}
        />
      )}
      {count != 8 && <Stepper count={count} />}
      <ScrollView>
        {count == 0 && (
          <MainCategory
            getSelectedSubCategory={getSelectedSubCategory}
            data={cat}
          />
        )}
        {count == 1 && <SubCategories subCategory={subCategory} />}
        {count == 2 && <Amentites />}
        {count == 3 && <AddProductDetail />}
        {count == 4 && <RentalPrice />}
        {count == 5 && <ScheduleProduct />}
        {count == 6 && <OperatorFee />}
        {count == 7 && <AddDiscount />}
        {/* {count == 8 && <VerificationSystem />} */}
        {/* {count == 9 && <VerifyCode />} */}
        {count == 8 && (
          <SucessScreen
            heading={`Your ${rentalModule.categoryType} information has reached to us...`}
          />
        )}
      </ScrollView>
      {count != 8 && (
        <View style={styles.bottomSection}>
          <Pressable onPress={onBack}>
            <Text style={styles.backText}>Back</Text>
          </Pressable>

          <Pressable onPress={onNext} style={styles.nextBtn}>
            <Text style={styles.nextText}>Next</Text>
          </Pressable>
        </View>
      )}
      {isLoading && <Loader />}
    </SafeAreaView>
  );
};

export default RentalSection;
