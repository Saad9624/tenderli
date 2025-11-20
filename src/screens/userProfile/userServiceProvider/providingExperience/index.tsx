import React, {useEffect, useState} from 'react';
import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from 'react-native';
import {NewInput} from '../../../../common';
import {colors, images} from '../../../../utils';
import styles from './styles';
import {NextBtn} from '..';
import {
  ServiceData,
  USER,
  updateServiceData,
} from '../../../../container/counterSlice';
import {useDispatch, useSelector} from 'react-redux';
import {handleOpenPicker} from '../../../../utils/contants';
import {getCategories, uploadImageToServer} from '../../../../api/api';
import {Loader} from '../../../../components';

const ProvidingExperience = ({setCount}) => {
  const user = useSelector(USER);
  const serviceData = useSelector(ServiceData);
  const [isLoading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const [info, setInfo] = useState({
    userId: user?._id,
    serviceType: 'onlineConsultancy',
    userProfile: 'user',
  });
  const [cat, setCat] = useState([]);
  const [detail, setDetail] = useState({
    serviceTitle: '',
    serviceCategory: '',
    description: '',
    consultancyImages: [],
    userId: user?._id,
    serviceType: 'onlineConsultancy',
  });

  const [count,setCounter] = useState<any>(1);
  const [name,setName] = useState<any>(0);
  const [age, setAge] = useState<number>(1);


  const handleOnNext = () => {
    if (info.serviceType === 'onlineConsultancy') {
      if (!detail.consultancyImages.length) return alert('Select Image');
      if (detail.serviceTitle == '') return alert('Enter Service Title');
      if (detail.serviceCategory == '') return alert('Enter Service Category');
      if (detail.description == '') return alert('Enter Service Descripion');
      const onlineConsultancyForm = {
        onlineConsultancyForm: [detail],
      };

      dispatch(updateServiceData(info));
      dispatch(updateServiceData(onlineConsultancyForm));
      setCount(1);
    } else {
      if (info.userProfile == '') return alert('Select server type');
      dispatch(updateServiceData(info));
      setCount(1);
    }
  };

  useEffect(() => {
    getServiceCategory();
  }, []);

  const getServiceCategory = () => {
    getCategories('').then(res => {
      // console.log('res', res?.data);
      if (res?.data?.categories) {
        setCat(res?.data?.categories);
      }
    });
  };

  const handleChange = (key: string) => (value: string) => {
    setDetail(prevInfo => ({
      ...prevInfo,
      [key]: value,
    }));
  };

  const onPressTab = val => () => {
    setInfo({
      ...info,
      serviceType: val,
    });
    setDetail({
      ...detail,
      serviceType: val,
    });
  };

  const handleImagePicker = () => {
    setLoading(true);
    handleOpenPicker(response => {
      // console.log('response', response.assets[0]);
      uploadImage(response?.assets[0]?.uri);
    });
  };

  const uploadImage = uri => {
    const formData = new FormData();
    formData.append('document', {
      name: 'image.png',
      type: 'image/png',
      uri: uri,
    });

    uploadImageToServer(formData).then(res => {
      setDetail({
        ...detail,
        consultancyImages: [res?.data?.documentUrl],
      });
      setLoading(false);
      // setInfo({
      //   ...info,
      //   userProfile: res?.data?.documentUrl,
      // });
      // console.log('uploadImageToServer', res?.data);
    });
  };

  const onPressServe = serverType => () => {
    setInfo({
      ...info,
      userProfile: serverType,
    });
  };
  return (
    <SafeAreaView style={styles.pageView}>
      {isLoading && <Loader />}

      <ScrollView>
        <View style={styles.rowView}>
          <Pressable
            onPress={onPressTab('onlineConsultancy')}
            style={styles.pointsCircle}>
            {info.serviceType == 'onlineConsultancy' && (
              <View style={styles.dot}></View>
            )}
          </Pressable>
          <Text style={styles.points}>Online Consultancy</Text>
          <Pressable
            onPress={onPressTab('serviceProvider')}
            style={styles.pointsCircle}>
            {info.serviceType == 'serviceProvider' && (
              <View style={styles.dot}></View>
            )}
          </Pressable>

          <Text style={styles.points}>Service Provider</Text>
        </View>
          <>
          <View>
            <Text style={styles.serveText}>Do you want to serve as?</Text>
            <View style={styles.row}>
              <Pressable
                onPress={onPressServe('user')}
                style={[
                  styles.serverBox,
                  {
                    borderColor:
                      info.userProfile == 'user' ? colors.blue : colors.border,
                  },
                ]}>
                <Text style={styles.serveType}>User Profile Page</Text>
              </Pressable>
              <Pressable
                onPress={onPressServe('company')}
                style={[
                  styles.serverBox,
                  {
                    borderColor:
                      info.userProfile == 'company'
                        ? colors.blue
                        : colors.border,
                  },
                ]}>
                <Text style={styles.serveType}>Company Page</Text>
              </Pressable>
            </View>
          </View>

            <Pressable onPress={handleImagePicker} style={styles.layoutview}>
              {detail.consultancyImages.length ? (
                <Pressable onPress={handleImagePicker}>
                  <Image
                    style={styles.imageSelection}
                    source={{uri: detail.consultancyImages[0]}}
                  />
                </Pressable>
              ) : (
                <Pressable onPress={handleImagePicker} style={styles.layout}>
                  <Image style={styles.layoutimage} source={images.layout} />
                </Pressable>
              )}
              <Text style={styles.add}>Add image or video</Text>
            </Pressable>

            <NewInput
              onChangeText={handleChange('serviceTitle')}
              header={'Service Title'}
              placeHolder={'Add your service title '}
            />
            <NewInput
              editable={false}
              data={cat.map(res => {
                return res.categoryName;
              })}
              getValue={e => {
                console.log('e', e);

                setDetail({
                  ...detail,
                  serviceCategory: e,
                });
              }}
              value={info.serviceCategory}
              dropdown
              onChangeText={handleChange('serviceCategory')}
              header={'Service Category'}
              placeHolder={'Select service category '}
            />
            <NewInput
              onChangeText={handleChange('description')}
              isLarge
              multiline
              maxWords
              header={'Description'}
              placeHolder={'Add description '}
            />
          </>
        <NextBtn onPress={handleOnNext} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProvidingExperience;
