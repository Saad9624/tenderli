import React, {useEffect, useState} from 'react';
import styles from './styles';
import {
  SafeAreaView,
  Text,
  View,
  Image,
  ScrollView,
  Pressable,
} from 'react-native';
import {
  DescriptionBox,
  Input,
  Loader,
  ProfileHeader,
  UserBottomTab,
} from '../../../../components';
import {images, colors} from '../../../../utils';
import StepCount from '../../../../components/stepCount';
import BreadCrum from '../../../../components/breadCrumb';
import {NewInput} from '../../../../common';
import {uploadImageToServer} from '../../../../api/api';
import {handleOpenPicker} from '../../../../utils/contants';
import {NextBtn} from '..';
import {useDispatch} from 'react-redux';
import {updateServiceData} from '../../../../container/counterSlice';

const UploadImage = ({setCount}) => {
  const dispatch = useDispatch();
  const [imageList, setImages] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const [info, setInfo] = useState({
    portfolioTitle: '',
    portfolioDescription: '',
    uploadServiceImages: [],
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
      setInfo({
        ...info,
        uploadServiceImages: imageList,
      });
    }
  }, [imageList]);

  // console.log('imageList', imageList);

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

  const handleNext = () => {
    if (!imageList.length) return alert('Select Images');
    if (info.portfolioTitle == '') return alert('Enter Project Title');
    if (info.portfolioDescription == '')
      return alert('Enter Project Description');

    const portfolio = {
      portfolio: [info],
    };
    console.log('portfolio', portfolio);

    dispatch(updateServiceData(portfolio));

    setCount(5);
  };

  const handleChange = (key: string) => (value: string) => {
    setInfo(prevInfo => ({
      ...prevInfo,
      [key]: value,
    }));
  };

  return (
    <SafeAreaView style={styles.pageView}>
      {isLoading && <Loader />}
      <ScrollView style={{marginBottom: 60, flex: 1}}>
        <View style={{paddingHorizontal: 20}}>
          <Text style={styles.uploadtext}>Upload Service Image</Text>

          {imageList?.length ? (
            <Pressable onPress={handleImagePicker} style={styles.uploadbox}>
              <Image style={styles.pickedImagea} source={{uri: imageList[0]}} />
            </Pressable>
          ) : (
            <Pressable onPress={handleImagePicker} style={styles.uploadbox}>
              <Image style={styles.upload} source={images.upload} />
              <Text style={styles.add}>Add image/video</Text>
            </Pressable>
          )}
          {imageList?.length ? (
            <View style={{flexDirection: 'row', marginTop: 10}}>
              {imageList?.map(uri => {
                return (
                  <View key={uri} style={styles.box}>
                    <Image style={styles.upload} source={{uri}} />
                  </View>
                );
              })}
            </View>
          ) : (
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
          )}
        </View>
        <NewInput
          onChangeText={handleChange('portfolioTitle')}
          header={'Title'}
          placeHolder={'Type your project title'}
        />
        <NewInput
          onChangeText={handleChange('portfolioDescription')}
          header={'Description'}
          placeHolder={'Type your description here'}
          maxWords
        />

        <NextBtn onPress={handleNext} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default UploadImage;
