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
import {BreadCrumb, Button, Loader, ProfileHeader} from '../../../components';
import {colors, images} from '../../../utils';
import {NewInput} from '../../../common';
import {USER} from '../../../container/counterSlice';
import {useSelector} from 'react-redux';
import {edituser, getLoggedInDetails} from '../../../api/api';
import {useIsFocused} from '@react-navigation/native';
import {handleOpenPicker} from '../../../utils/contants';
import {navigationRef} from '../../../navigation/navigationService';

const EditProfileInfo = () => {
  const user = useSelector(USER);
  const [isLoading, setLoading] = useState(false);
  const isFocused = useIsFocused();
  const [data, setData] = useState({
    fullName: '',
    phone: '',
    aboutMe: '',
    governmentId: '',
    education: '',
    country: '',
    city: '',
    jobTitle: '',
    companyName: '',
    skills: '',
    profileImage: '',
    email: '',
  });

  useEffect(() => {
    getDetails();
  }, [isFocused]);

  const getDetails = () => {
    setLoading(true);
    getLoggedInDetails(user?._id).then(res => {
      if (res?.data?.success) {
        const user = res?.data?.user;
        setData({
          ...data,
          fullName: user?.fullName ? user?.fullName : '',
          phone: user?.phone ? user?.phone : '',
          aboutMe: user?.aboutMe ? user?.aboutMe : '',
          governmentId: user?.governmentId ? user?.governmentId : '',
          education: user?.education ? user?.education : '',
          country: user?.country ? user?.country : '',
          city: user?.city ? user?.city : '',
          jobTitle: user?.jobTitle ? user?.jobTitle : '',
          companyName: user?.companyName ? user?.companyName : '',
          skills: user?.skills ? user?.skills : '',
          profileImage: user?.profileImage ? user?.profileImage : '',
          email: user?.email ? user?.email : '',
        });
      }
      setLoading(false);
    });
  };

  // console.log('data', data);
  const handleChange = (key: string) => (value: string) => {
    setData(prevInfo => ({
      ...prevInfo,
      [key]: value,
    }));
  };

  const handleImagePicker = () => {
    handleOpenPicker(response => {
      console.log('response', response.assets[0]);
      setData({
        ...data,
        profileImage: response.assets[0].uri,
      });
    });
  };

  const handleNext = () => {
    console.log('data', data);

    if (data.profileImage == '') return alert('Select an Image');
    if (data.email == '') return alert('Enter email');
    if (data.phone == '') return alert('Enter phone');
    if (data.governmentId == '') return alert('Enter governmentId');
    if (data.aboutMe == '') return alert('Enter aboutMe');
    if (data.education == '') return alert('Enter education');
    if (data.jobTitle == '') return alert('Enter jobTitle');
    if (data.companyName == '') return alert('Enter companyName');
    if (!data.skills.length) return alert('Add Skills');

    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      key !== 'profileImage' && formData.append(key, value);
    });

    formData.append('profileImage', {
      name: 'image.png',
      type: 'image/png',
      uri: data.profileImage,
    });

    setLoading(true);
    edituser(formData, user?._id)
      .then(res => {
        setLoading(false);
        console.log('Res', res?.data);
        if (res?.data.success) {
          navigationRef.goBack();
        }
      })
      .catch(err => {
        console.log('err', err);
      });

    console.log('formData', formData);
  };

  return (
    <SafeAreaView style={styles.pageView}>
      {isLoading && <Loader />}
      <ScrollView>
        <ProfileHeader centerheading="Edit Profile Info" />
        {!data.profileImage ? (
          <View style={styles.jView}>
            <Text style={styles.jtext}>J</Text>
            <Pressable onPress={handleImagePicker} style={styles.addtab}>
              <Image style={styles.cameraimage} source={images.camimage} />
              <Text style={styles.add}>Add</Text>
            </Pressable>
          </View>
        ) : (
          <Pressable onPress={handleImagePicker}>
            <Image source={{uri: data.profileImage}} style={styles.jView} />
          </Pressable>
        )}
        <BreadCrumb heading="About Me" />
        <NewInput
          value={data.fullName}
          header={'Full Name'}
          placeHolder={'John'}
          onChangeText={handleChange('fullName')}
        />
        {/* <NewInput header={'Last Name'} placeHolder={'Dailey'} /> */}
        <NewInput
          isChange
          value={data.email}
          header={'Email Address'}
          placeHolder={'JohnDailey@gmail.com'}
          onChangeText={handleChange('email')}
        />
        <NewInput
          value={data.phone}
          isChange
          header={'Phone Number'}
          placeHolder={'+180 8900 7856 6778'}
          onChangeText={handleChange('phone')}
        />
        <NewInput
          value={data.governmentId}
          isRemove
          header={'Government ID'}
          placeHolder={'Provided'}
          onChangeText={handleChange('governmentId')}
        />
        <NewInput
          value={data.aboutMe}
          header={'About'}
          isLarge
          multiline
          placeHolder={'Add about yourself'}
          onChangeText={handleChange('aboutMe')}
        />
        <NewInput
          value={data.education}
          header={'Education'}
          placeHolder={'Add you education'}
          onChangeText={handleChange('education')}
        />
        <BreadCrumb heading="Company Details" />
        <NewInput
          value={data.jobTitle}
          education
          header={'Job Title'}
          placeHolder={'Add your job title'}
          onChangeText={handleChange('jobTitle')}
        />
        <NewInput
          value={data.companyName}
          header={'Company name'}
          placeHolder={'Add your company name'}
          onChangeText={handleChange('companyName')}
        />
        <BreadCrumb heading="Talent Information" />
        <NewInput
          onChangeText={handleChange('skills')}
          header={'Skill name'}
          placeHolder={'Add your skill'}
        />
        {/* <NewInput header={'Skill name'} placeHolder={'Add your skill'} /> */}
      </ScrollView>

      <Button
        onPress={handleNext}
        text="Save Profile"
        backgroundColor={colors.blue}
        textColor={colors.white}
        borderColor={colors.blue}
      />
    </SafeAreaView>
  );
};

export default EditProfileInfo;
