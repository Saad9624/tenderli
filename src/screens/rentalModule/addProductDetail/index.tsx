import {
  View,
  Text,
  SafeAreaView,
  Pressable,
  Image,
  ScrollView,
} from 'react-native';
import React from 'react';
import {
  BreadCrumb,
  Input,
  LocationComponent,
  ProfileHeader,
} from '../../../components';
import {images} from '../../../utils';
import {NewInput} from '../../../common';
import styles from './styles';

const AddProductDetail = () => {
  return (
    <ScrollView style={{flex: 1, marginBottom: 50}}>
      <BreadCrumb h3 heading={'Add Images '} />
      <View style={[styles.row, {marginHorizontal: 20}]}>
        <Pressable style={[styles.addImageView, {marginRight: 5}]}>
          <Image source={images.gallery} style={styles.gallery} />
          <Text style={styles.addImage}>Add Cover Image</Text>
        </Pressable>

        <Pressable style={[styles.addImageView, {marginLeft: 5}]}>
          <Image source={images.gallery} style={styles.gallery} />
          <Text style={styles.addImage}>Add Image</Text>
        </Pressable>
      </View>
      <View style={[styles.row, {marginHorizontal: 20, marginVertical: 10}]}>
        <Pressable style={[styles.addImageView, {marginRight: 5}]}>
          <Image source={images.gallery} style={styles.gallery} />
          <Text style={styles.addImage}>Add Image</Text>
        </Pressable>

        <Pressable style={[styles.addView, {marginLeft: 5}]}>
          <Image source={images.plus} style={styles.plus} />
          <Text style={styles.add}>Add</Text>
        </Pressable>
      </View>
      <NewInput
        header="Product Name "
        placeHolder={'Enter your product name'}
      />
      <NewInput
        isLarge
        multiline
        maxWords
        header="Description *"
        placeHolder={
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500"
        }
      />
      <NewInput
        isLocation
        header="Location"
        placeHolder={'Add your location'}
      />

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
        header="Brand Name"
        placeHolder={'Enter your vehicle brand name'}
      />

      <View style={styles.row}>
        <NewInput
          containerStyle={styles.input}
          header="Model"
          placeHolder={'model '}
        />
        <NewInput
          containerStyle={styles.input}
          header="Production year"
          placeHolder={'year '}
        />
      </View>
    </ScrollView>
  );
};

export default AddProductDetail;
