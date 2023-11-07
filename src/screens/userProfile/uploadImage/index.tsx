import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, View, Image, ScrollView} from 'react-native';
import {
  DescriptionBox,
  Input,
  ProfileHeader,
  UserBottomTab,
} from '../../../components';
import {images,colors} from '../../../utils';
import StepCount from '../../../components/stepCount';
import BreadCrum from '../../../components/breadCrumb';

const UploadImage = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader centerheading="Providing Experience" />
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

        <Input placeHolder="Type your project title" tabHeader="Title" 
          headrefontsize={12}
          borderheight={50}
          borderColor={colors.category}
          textcolor={colors.gray3}
          textfontsize={12}/>
        <DescriptionBox
          tabHeader="Description"
          placeHolder="Type your description here" count="0/750 "
        />

        <UserBottomTab addtab text="Next"  backgroundcolor={colors.black}/>
      </ScrollView>
    </SafeAreaView>
  );
};

export default UploadImage;
