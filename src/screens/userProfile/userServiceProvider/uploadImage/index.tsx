import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, View, Image, ScrollView} from 'react-native';
import {
  DescriptionBox,
  Input,
  ProfileHeader,
  UserBottomTab,
} from '../../../../components';
import {images, colors} from '../../../../utils';
import StepCount from '../../../../components/stepCount';
import BreadCrum from '../../../../components/breadCrumb';
import {NewInput} from '../../../../common';

const UploadImage = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ScrollView style={{marginBottom: 60, flex: 1}}>
        <View style={{paddingHorizontal: 20}}>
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
        </View>
        <NewInput header={'Title'} placeHolder={'Type your project title'} />
        <NewInput
          header={'Description'}
          placeHolder={'Type your description here'}
          maxWords
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default UploadImage;
