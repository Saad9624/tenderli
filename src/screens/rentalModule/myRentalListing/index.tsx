import React, {useEffect, useState} from 'react';
import {SafeAreaView, ScrollView} from 'react-native';
import {BreadCrumb, Loader, ProfileHeader} from '../../../components';
import {MyJobItem, ServiceItem} from '../../../listItems';
import {images} from '../../../utils';
import {globalContainer} from '../../../utils/contants';
import {getAllRentals} from '../../../api/api';
import {USER} from '../../../container/counterSlice';
import {useSelector} from 'react-redux';

const MyRentals = () => {
  const [list, setList] = useState({});
  const [isLoading, setLoading] = useState(false);
  const user = useSelector(USER);
  useEffect(() => {
    getRentals();
  }, []);

  const getRentals = () => {
    setLoading(true);
    getAllRentals(user?._id).then(res => {
      if (res?.data?.success) {
        const combinedArray = [
          ...res?.data?.combinedRentals.houses,
          ...res?.data?.combinedRentals.vehicles,
          ...res?.data?.combinedRentals?.equipmentals,
        ];
        setLoading(false);
        setList(combinedArray);
      }
    });
  };

  return (
    <SafeAreaView style={globalContainer}>
      <ProfileHeader />
      {isLoading && <Loader />}
      <BreadCrumb h1 heading={`Listings ${list?.length || 0}`} />
      <ScrollView>
        {list?.length
          ? list?.map(res => {
              return (
                <ServiceItem
                  price={res?.basePrice}
                  image={
                    res?.productImages?.length ? res?.productImages[0] : ''
                  }
                  name={res?.productName}
                  isOffer
                  item={res}
                />
              );
            })
          : null}
      </ScrollView>
    </SafeAreaView>
  );
};

export default MyRentals;
