import {
  View,
  Text,
  SafeAreaView,
  Pressable,
  Image,
  ScrollView,
} from 'react-native';
import React from 'react';
import styles from './styles';
import {
  BreadCrumb,
  Input,
  LocationComponent,
  ProfileHeader,
} from '../../../components';
import {images} from '../../../utils';
import {NewInput} from '../../../common';
import {globalContainer} from '../../../utils/contants';

const EditPost = () => {
  return (
    <SafeAreaView style={globalContainer}>
      <ProfileHeader saveBtn heading={'Edit Post'} />
      <ScrollView style={{flex: 1}}>
        <BreadCrumb h3 heading={'Add Media/Photos'} />
        <Pressable style={styles.addBtn}>
          <Image style={styles.gallery} source={images.gallery} />
        </Pressable>
        <BreadCrumb h3 heading={'Job Details'} />
        <NewInput
          header="Job Title"
          placeHolder={'Looking for Accounts Manager Head'}
        />
        <NewInput
          dropdown
          header="Job Category"
          placeHolder={'Select Category'}
        />
        <NewInput
          isLarge
          multiline
          maxWords
          header="Job Description"
          placeHolder={
            "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500"
          }
        />
        <BreadCrumb h3 heading={'Location'} />
        <View style={styles.row}>
          <NewInput
            containerStyle={styles.input}
            dropdown
            header="Country"
            placeHolder={'select '}
          />
          <NewInput
            containerStyle={styles.input}
            dropdown
            header="City"
            placeHolder={'select '}
          />
        </View>

        <NewInput
          dropdown
          header="Location"
          placeHolder={'Add your location'}
        />
        <LocationComponent
          showLocation={false}
          style={styles.locationComponent}
        />

        <BreadCrumb h3 heading={'Documents'} />
        <NewInput
          pdf
          showPdf
          header="Contract Agreement"
          placeHolder={'File must be in pdf, word etc. '}
        />
        <NewInput
          pdf
          header="Specifications"
          placeHolder={'Files must be in pdf, word etc.. '}
        />

        <BreadCrumb h3 heading={'Tender Deadline'} />
        <NewInput date header="Last submission date" placeHolder={'15/9/23'} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default EditPost;
