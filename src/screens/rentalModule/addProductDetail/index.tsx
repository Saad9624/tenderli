import {
  View,
  Text,
  SafeAreaView,
  Pressable,
  Image,
  ScrollView,
  FlatList,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {
  BreadCrumb,
  Input,
  LocationComponent,
  ProfileHeader,
} from '../../../components';
import {images} from '../../../utils';
import {NewInput} from '../../../common';
import styles from './styles';
import {useDispatch, useSelector} from 'react-redux';
import {
  RentalModule,
  updateRentalModule,
} from '../../../container/counterSlice';
import {uploadImageToServer} from '../../../api/api';
import {WIDTH, handleOpenPicker} from '../../../utils/contants';

const AddProductDetail = () => {
  const dispatch = useDispatch();
  const [imageList, setImages] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const rentalModule = useSelector(RentalModule);
  const [info, setInfo] = useState({
    productName: '',
    productDescription: '',
    location: '',
    country: '',
    city: '',
    brandName: '',
    Model: '',
    productionYear: '',
    productImages: [],
  });

  const handleImagePicker = () => {
    handleOpenPicker(response => {
      const imagesuri = response.assets.map(item => {
        return item.uri;
      });
      uploadAllImages(imagesuri);
      // const imageURIs = ['uri1', 'uri2', 'uri3']; // Replace with your array of image URIs

      // setImages(response.assets)
      // UploadImage(response?.assets[0]?.uri)
    });
  };

  const uploadImage = uri => {
    const formData = new FormData();
    setLoading(true);
    formData.append('document', {
      name: 'image.png',
      type: 'image/png',
      uri: uri,
    });

    uploadImageToServer(formData).then(res => {
      // console.log('uploadImageToServer', res?.data);
      setImages(prevImages => [...prevImages, res?.data?.documentUrl]);

      setLoading(false);
    });
  };

  useEffect(() => {
    if (imageList.length) {
      dispatch(updateRentalModule({productImages: imageList}));
      setInfo({
        ...info,
        productImages: imageList,
      });
    }
  }, [imageList]);

  const uploadAllImages = async imageURIs => {
    const uploadPromises = imageURIs.map(uri => uploadImage(uri));

    try {
      const results = await Promise.all(uploadPromises);
      setLoading(false);
    } catch (error) {
      console.error('Error uploading images:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (info) {
      dispatch(updateRentalModule(info));
    }
  }, [info]);

  const handleChange = (key: string) => (value: string) => {
    setInfo(prevInfo => ({
      ...prevInfo,
      [key]: value,
    }));
  };

  return (
    <ScrollView style={{flex: 1, marginBottom: 120}}>
      <BreadCrumb h3 heading={'Add Images '} />
      {!imageList?.length && (
        <View style={[styles.row, {marginHorizontal: 20, marginVertical: 10}]}>
          <Pressable
            onPress={handleImagePicker}
            style={[styles.addImageView, {marginRight: 5}]}>
            <Image source={images.gallery} style={styles.gallery} />
            <Text style={styles.addImage}>Add Image</Text>
          </Pressable>

          <Pressable
            onPress={handleImagePicker}
            style={[styles.addView, {marginLeft: 5}]}>
            <Image source={images.plus} style={styles.plus} />
            <Text style={styles.add}>Add</Text>
          </Pressable>
        </View>
      )}
      <FlatList
        numColumns={2}
        style={{marginHorizontal: 10}}
        data={imageList}
        contentContainerStyle={{
          justifyContent: 'space-between',
        }}
        renderItem={({item}) => {
          return (
            <Pressable
              style={[
                styles.addImageView,
                {
                  width: '47.5%',
                  flex: 0,
                  marginVertical: 10,
                  marginHorizontal: 5,
                },
              ]}>
              <Image source={{uri: item}} style={styles.gallery} />
              <Text style={styles.addImage}>Add Image</Text>
            </Pressable>
          );
        }}
      />
      <NewInput
        onChangeText={handleChange('productName')}
        header="Product Name "
        placeHolder={'Enter your product name'}
      />
      <NewInput
        isLarge
        multiline
        onChangeText={handleChange('productDescription')}
        maxWords
        header="Description *"
        placeHolder={
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500"
        }
      />
      <NewInput
        onChangeText={handleChange('location')}
        // isLocation
        header="Location"
        placeHolder={'Add your location'}
      />

      <View style={styles.row}>
        <NewInput
          onChangeText={handleChange('country')}
          containerStyle={styles.input}
          // dropdown
          header="Country"
          placeHolder={'Enter '}
        />
        <NewInput
          onChangeText={handleChange('city')}
          containerStyle={styles.input}
          // dropdown
          header="City"
          placeHolder={'Enter '}
        />
      </View>
      <NewInput
        onChangeText={handleChange('brandName')}
        header="Brand Name"
        placeHolder={'Enter your vehicle brand name'}
      />

      <View style={styles.row}>
        <NewInput
          onChangeText={handleChange('Model')}
          containerStyle={styles.input}
          header="Model"
          placeHolder={'model '}
        />
        <NewInput
          onChangeText={handleChange('productionYear')}
          containerStyle={styles.input}
          header="Production year"
          placeHolder={'year '}
        />
      </View>
    </ScrollView>
  );
};

export default AddProductDetail;
