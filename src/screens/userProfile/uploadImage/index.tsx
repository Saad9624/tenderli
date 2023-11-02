import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, View, Image, ScrollView} from 'react-native';
import {
  DescriptionBox,
  Input,
  ProfileHeader,
  UserProfilTab,
} from '../../../components';
import {images} from '../../../utils';
import StepCount from '../../../components/stepCount';
import BreadCrum from '../../../components/breadCrumb';

const UploadImage = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader mainheading="Providing Experience" />
      <StepCount />
      <ScrollView>
        <Text style={styles.uploadtext}>Upload Service Image</Text>

        <View style={styles.uploadbox}>
          <Image style={styles.upload} source={images.upload} />
          <Text style={styles.add}>Add image/video</Text>
        </View>
        <View style={styles.row}>
          <View style={styles.box}>
            <Image style={styles.upload} source={images.upload} />
          </View>
          <View style={styles.box}>
            <Image style={styles.upload} source={images.upload} />
          </View>
          <Image style={styles.plus} source={images.plus} />
          <Text style={styles.more}>More</Text>
        </View>

        <Input placeHolder="Type your project title" tabHeader="Title" />
        <DescriptionBox
          tabHeader="Description"
          placeHolder="Type your description here"
        />

        <UserProfilTab addtab text="Next" />
      </ScrollView>
    </SafeAreaView>
  );
};

export default UploadImage;
