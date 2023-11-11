import {View, Text, SafeAreaView, Image, ScrollView} from 'react-native';
import React from 'react';
import styles from './styles';
import {BreadCrumb, ProfileHeader} from '../../../components';
import {images} from '../../../utils';
import {NewInput, RatingView} from '../../../common';

const Review = () => {
  return (
    <SafeAreaView style={{flex: 1}}>
      <ProfileHeader heading={'Review'} />
      <ScrollView>
        <View style={styles.reviewSection}>
          <Image source={images.reviewImage} style={styles.reviewImage} />
        </View>
        <BreadCrumb
          style={styles.breadCrumb}
          heading={'Your Project is Delivered'}
        />
        <RatingView
          heading={
            'Was the communication from the service provider clear and timely?'
          }
        />
        <RatingView
          heading={
            'Did the service you received match the description provided by the service provider?'
          }
        />
        <RatingView heading={'Would you recommend this service to others?'} />

        <NewInput
          header={'Any Additional comments'}
          placeHolder={'Write your review here.'}
          isLarge
          multiline
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default Review;
