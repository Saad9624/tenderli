import React, {useEffect, useState} from 'react';
import styles from './styles';
import {SafeAreaView, Text, Image} from 'react-native';
import {Loader, ProfileHeader} from '../../../../components';
import {images} from '../../../../utils';
import {useSelector} from 'react-redux';
import {ServiceData} from '../../../../container/counterSlice';
import {createService} from '../../../../api/api';
import {useNavigation} from '@react-navigation/native';

const Published = () => {
  const [isLoading, setLoading] = useState(true);
  const serviceData = useSelector(ServiceData);
  const navigation = useNavigation();
  useEffect(() => {
    postdata();
  }, []);

  const postdata = () => {
    createService(serviceData).then(res => {
      console.log('res', res?.data);
      if (res?.data.success) {
        setLoading(false);
        setTimeout(() => {
          navigation.goBack();
        }, 3000);
      } else {
        alert(res?.data?.message);
        navigation.goBack();
      }
    });
  };

  return (
    <SafeAreaView style={styles.pageView}>
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <Image style={styles.tenderlylogo} source={images.tLogo}></Image>
          <Text style={styles.offer}>
            Your consultancy information has reached us.
          </Text>
          <Text style={styles.offersend}>
            After it is reviewed, we will publish it as soon as possible and
            inform you. Thank you for joining our community.
          </Text>
        </>
      )}
    </SafeAreaView>
  );
};

export default Published;
