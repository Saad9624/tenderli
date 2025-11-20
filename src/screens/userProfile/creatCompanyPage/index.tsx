import React, {useEffect, useState} from 'react';
import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from 'react-native';
import {BottomSheet, NewInput} from '../../../common';
import {Button, Loader} from '../../../components';
import ProfileHeader from '../../../components/profilHeader';
import {colors, images} from '../../../utils';
import styles from './styles';
import {useSelector} from 'react-redux';
import {USER} from '../../../container/counterSlice';
import {createCompany, getCityBasedOnCountry, getCountry, uploadImageToServer} from '../../../api/api';
import SucessScreen from '../../rentalModule/successScreen';
import {handleOpenPicker} from '../../../utils/contants';

const CreatCompanyPage = () => {
  const [visiblity, setVisibility] = useState(false);
  const onPress = () => setVisibility(!visiblity);
  const user = useSelector(USER);
  const [info, setInfo] = useState({
    userId: user?._id,
    companyName: '',
    aboutCompany: '',
    companyAddress: '',
    country: '',
    city: '',
    industry: '',
    website: '',
    companySize: '',
    tagLine: '',
    companyImage: '',
    countryName:'',
    cityName:'',
    bannerImage:'',
    verify:true,
  });
  const [isLoading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [countryList,setCountryList]=useState(null);
  const [cityList,setCityList]=useState(null);

  useEffect(()=>{
    const getCountries = async()=>{
      const result = await getCountry();
      if(result?.data){
        setCountryList(result?.data)
      }
    }
    getCountries()
  },[])

  useEffect(() => {
    return () => {
      setSuccess(false);
    };
  }, []);

  const handleChange = (key: string) => (value: string) => {
    setInfo(prevInfo => ({
      ...prevInfo,
      [key]: value,
    }));
  };

  const handleCreateCompany = async () => {
    if (info.bannerImage == '') return alert('Select Company Banner');
    if (info.companyImage == '') return alert('Select Company Image');
    if (info.companyName == '') return alert('Enter Company Name');
    if (info.aboutCompany == '') return alert('Enter About Company');
    if (info.companyAddress == '') return alert('Enter Address');
    if (info.country == '') return alert('Select Country');
    if (info.city == '') return alert('Select City');
    if (info.industry == '') return alert('Enter Industry');
    if (info.tagLine == '') return alert('Enter TagLine');
    if (info.companySize == '') return alert('Enter Company Size');
    setLoading(true);

    const formData = new FormData();

    Object.entries(info).forEach(([key, value]) => {
      key !== 'companyImage' && formData.append(key, value);
    });

    formData.append('companyImage', {
      name: 'image.png',
      type: 'image/png',
      uri: info.companyImage,
    });

    console.log('form', formData);

    // return;

    await createCompany(formData)
      .then(res => {
        setLoading(false);
        console.log('res', res?.data);
        if (res?.data?.success) {
          setSuccess(true);
        } else {
          alert(res?.data?.message);
        }
      })
      .catch(err => {
        console.log(err);
      });
  };

  const handleImagePicker = (type) => {
    handleOpenPicker(response => {
      console.log('response', response.assets[0].uri);
      if(type == 'image'){
        setInfo({
          ...info,
          companyImage: response.assets[0].uri,
        });
      }
      else{
        setInfo({
          ...info,
          bannerImage: response.assets[0].uri,
        });
      }
      
    });
  };
  

  return (
    <SafeAreaView style={styles.pageView}>
      {isLoading && <Loader />}
      {success ? (
        <>
          <SucessScreen
            heading="Page Created Successfully"
            subHeading="Your Company Page has been created successfully."
          />
        </>
      ) : (
        <>
          <ProfileHeader heading="Create company page" />

          <ScrollView>

          <View style={styles.banner}>
          {info.companyImage ? 
                <Image
                  style={{
                    width: '100%',
                    height:150 ,
                    borderRadius: 5,
                    resizeMode: 'cover',
                  }}
                  source={{uri: info.bannerImage}}
                />:  <Image source={images.gallery}/>}
            <Pressable onPress={()=>handleImagePicker('banner')} style={styles.cameraIcon}>
              <Image style={styles.camera} source={images.camera} />
            </Pressable>
          </View>

            <Pressable onPress={()=>handleImagePicker('image')} style={styles.rowView}>
              {info.companyImage ? (
                <Image
                  style={{
                    width: 100,
                    height: 100,
                    borderRadius: 5,
                    resizeMode: 'contain',
                    borderWidth:1,
                    borderColor:colors.blue
                  }}
                  source={{uri: info.companyImage}}
                />
              ) : (
                <View style={styles.uploadlogoBox}>
                  <Image style={styles.rectangle1} source={images.Rectangle} />
                  <Image style={styles.rectangle2} source={images.Rectangle2} />
                  <Image style={styles.rectangle3} source={images.Rectangle} />
                </View>
              )}
              <Text style={styles.upload}>Upload Company Logo</Text>
            </Pressable>

            <NewInput
              onChangeText={handleChange('companyName')}
              header={'Name'}
              placeHolder={'Add your organization name'}
            />
            <NewInput
              onChangeText={handleChange('aboutCompany')}
              isLarge
              multiline
              header={'About'}
              placeHolder={'Add about your organization'}
            />
            <NewInput
              onChangeText={handleChange('companyAddress')}
              header={'Company address'}
              placeHolder={'Add your company address'}
            />

            <View style={[styles.row1,{alignItems:'flex-start'}]}>
              <NewInput
                editable={false}
                data={countryList?.map((res)=>{return {value:res?.name,key:res?._id}})}
                onChangeText={handleChange('country')}
                containerStyle={styles.input}
                dropdown={countryList?.length}
                showDropDown
                getValue={async(e)=>{
                  const result = await getCityBasedOnCountry(e.key)
                  setCityList(result?.data)
                  setInfo({
                    ...info,
                    country:e.key,
                    countryName:e.value
                  })
                  
                }}
                value={info.countryName}
                header="Country"
                placeHolder={'select'}
              />
              <NewInput
                data={cityList?.map((res)=>{return {value:res?.name,key:res?._id}})}
                onChangeText={handleChange('city')}
                containerStyle={styles.input}
                dropdown={cityList?.length}
                editable={false}
                value={info.city}
                header="City"
                getValue={async(e)=>{
                  setInfo({
                    ...info,
                    city:e.key,
                    cityName:e.value
                  })
                  
                }}
                value={info.cityName}
                placeHolder={'select '}
              />
            </View>
            <NewInput
              value={info.industry}
              onChangeText={handleChange('industry')}
              header={'Industry'}
              placeHolder={'ex. Information services'}
              // dropdown
            />
            <NewInput
              value={info.website}
              onChangeText={handleChange('website')}
              header={'Website'}
              placeHolder={'Begin with http:// or www.'}
            />
            <NewInput
              onChangeText={handleChange('tagLine')}
              onPressTag={onPress}
              header={'Tagline'}
              placeHolder={'Add Tagline'}
            />
            <NewInput
              onChangeText={handleChange('companySize')}
              header={'Company size'}
              placeHolder={'select size'}
            />
            <View style={styles.checkview}>
              <Image
                style={styles.squarechkimage}
                source={images.checksquare}
              />
              <Text style={styles.text}>
                I verify that I am an authorized representative of this
                organization and have the right to act on its behalf in the
                creation and management of this page. The organization and I
                agree to the additional terms for Pages.
              </Text>
            </View>
            <Button
              onPress={handleCreateCompany}
              text="Create Page"
              backgroundColor={colors.blue}
              borderColor={colors.blue}
              textColor={colors.white}
            />
          </ScrollView>
        </>
      )}

      <BottomSheet
        heading="Importance of Tagline"
        visiblity={visiblity}
        setVisibility={setVisibility}
        children={
          <View>
            <Text style={styles.taglineText}>
              {' '}
              Lorem Ipsum has been the industry's standard dummy text ever since
              the 1500s, when an unknown printer took a galley of type and
              scrambled it to make a type specimen book. It has survived not
              only five centuries, but also the leap into electronic
              typesetting, remaining essentially unchanged.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default CreatCompanyPage;
