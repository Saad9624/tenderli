import {View, Text, SafeAreaView} from 'react-native';
import React from 'react';
import styles from './styles';
import {BreadCrumb, HeaderSection, ProfileHeader} from '../../../components';
import {MyJobItem} from '../../../listItems';
import {images} from '../../../utils';
import {globalContainer} from '../../../utils/contants';

const MyJobs = () => {
  return (
    <SafeAreaView style={globalContainer}>
      <ProfileHeader />
      <BreadCrumb h1 heading={'My Offers'} />
      {[images.myJob, images.myJob2].map(res => {
        return <MyJobItem isOffer item={res} />;
      })}
    </SafeAreaView>
  );
};

export default MyJobs;
