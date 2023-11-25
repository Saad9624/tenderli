import React from 'react';
import {SafeAreaView} from 'react-native';
import {BreadCrumb, ProfileHeader} from '../../../components';
import {MyJobItem} from '../../../listItems';
import {images} from '../../../utils';
import styles from './styles';

const MyJobs = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ProfileHeader />
      <BreadCrumb h1 heading={'My Job Posting'} />
      {[images.myJob, images.myJob2].map(res => {
        return <MyJobItem key={res} item={res} />;
      })}
    </SafeAreaView>
  );
};

export default MyJobs;
