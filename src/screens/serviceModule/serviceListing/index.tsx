import React, {useEffect, useState} from 'react';
import {SafeAreaView, ScrollView} from 'react-native';
import {BreadCrumb, Loader, ProfileHeader} from '../../../components';
import {MyJobItem, ServiceItem} from '../../../listItems';
import {images} from '../../../utils';
import {globalContainer} from '../../../utils/contants';
import {getAllRentals, getAllServices} from '../../../api/api';
import {useSelector} from 'react-redux';
import {USER} from '../../../container/counterSlice';

const MyServicesListing = () => {
  const [list, setList] = useState({});
  const [isLoading, setLoading] = useState(false);
  const user = useSelector(USER);

  useEffect(() => {
    getServicesListing();
  }, []);

  const getServicesListing = () => {
    setLoading(true);
    getAllServices(user?._id).then(res => {
      if (res?.data?.success) {
        setLoading(false);
        setList(res?.data?.services);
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
                  price={res?.pricing?.length ? res?.pricing[0]?.price : '0'}
                  image={
                    res?.onlineConsultancyForm?.length
                      ? res?.onlineConsultancyForm[0]?.consultancyImages[0]
                      : ''
                  }
                  name={
                    res?.onlineConsultancyForm?.length
                      ? res?.onlineConsultancyForm[0]?.serviceTitle
                      : 'N/A'
                  }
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

export default MyServicesListing;
