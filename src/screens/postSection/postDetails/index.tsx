import React, { useEffect, useState } from 'react';
import styles from './styles';
import {
  SafeAreaView,
  Image,
  Text,
  ImageBackground,
  ScrollView,
  View,
  Pressable,
  Switch,
} from 'react-native';
import { colors, images } from '../../../utils';
import { PostHeader, CalendarModal, Loader } from '../../../components';
import { BottomSheet, NewInput } from '../../../common';
import { navigate } from '../../../navigation/navigationService';
import { handleOpenPicker, pickDocument } from '../../../utils/contants';
import axios from 'axios';
import Geolocation from '@react-native-community/geolocation';
import { postJob, uploadImageToServer } from '../../../api/api';
import { useSelector } from 'react-redux';


const PostDetails = ({ route }) => {
  const [visitbility, setVisibility] = useState(false);
  const onSelectDate = () => setVisibility(!visitbility);
  const toggleModal = () => setVisibility(!visitbility);
  const toggleModal1 = () => setCalendar(!calendarVisbility);
  const [imagesUri, setImages] = useState(null);
  const [isEnabled, setIsEnabled] = useState(false);
  const [calendarVisbility, setCalendar] = useState(false);
  const { selectedCategoryId, selectedSubCategoryId,jobType } = route?.params;
  const params = route?.params;
  const {user} = useSelector(state=>state?.CounterReducer);

  
  const [jobDetail, setJobDetails] = useState({
    selectedCategoryId,
    selectedSubCategoryId,
    userId: user?._id,
    jobType,
    tenderSecure: false,
    jobName: '',
    location: '',
    country: '',
    city: '',
    lat: 0,
    lng: 0,
    description: '',
    displayImages: [],
    documents: [],
    deadlineOfBidding: '',
    addContacts: [],
  });
  const [isLoading, setLoading] = useState(false);
  const toggleSwitch = () => setIsEnabled(previousState => !previousState);

  useEffect(() => {
    setJobDetails({
      ...jobDetail,
      tenderSecure: isEnabled
    })

  }, [isEnabled]);


  const handlePicker = () => {
    pickDocument((res) => {
       uploadPdf(res)
    });
  };

  const handleImagePicker = async () => {
    handleOpenPicker(async response => {
      if (response?.assets?.length > 0) {
        const pickedImages = response.assets;

        for (const image of pickedImages) {
          await uploadImage(image);
          setLoading(true)
        }
      }
    });
  };

  const uploadImage = image => {
    const formData = new FormData();
    formData.append('document', {
      uri: image.uri,
      type: image.type || 'image/jpeg',
      name: image.fileName || 'photo.jpg',
    });

    uploadImageToServer(formData).then(res => {

      // setDetail({
      //   ...detail,
      //   consultancyImages: [res?.data?.documentUrl],
      // });
      const imageData = {
        name: image.fileName || 'unknown.png',
        url: res?.data?.documentUrl,
        publicId: res?.data.publicId,
      };

      setJobDetails(prev => ({
        ...prev,
        displayImages: [...prev.displayImages, imageData],
      }));
      setLoading(false);
      // setLoading(false);
      // setInfo({
      //   ...info,
      //   userProfile: res?.data?.documentUrl,
      // });
      // console.log('uploadImageToServer', res?.data);
    });
  };


  const getLocation = () => {
    Geolocation.getCurrentPosition(info => {
      fetchAddress(info?.coords?.latitude, info?.coords?.longitude)
    });
  }


  const RenderImages = () => {
    return (
      <Pressable onPress={handleImagePicker} style={styles.gallery}>
        {jobDetail?.displayImages?.map((res) => {
          return (
            <View key={res?.publicId} style={styles.imageView}>
              <Image source={{ uri: res?.url }} style={styles.galleryImage} />
            </View>
          )
        })}
      </Pressable>
    )
  }

  const onDayPress = (e) => {
    setJobDetails({
      ...jobDetail,
      deadlineOfBidding: e?.dateString
    })
  };

  const fetchAddress = async (latitude, longitude) => {
    try {
      const response = await axios.get(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=AIzaSyD9cPCqPy-cHbesVFrSqNvqLNvCOM2Y2Jw
`
      );

      if (response.data.results.length > 0) {
        const address = response.data.results[0].formatted_address;
        if (address) {
          const parts = address?.split(',');
          const trimmed = parts.map(part => part.trim());
          const city = trimmed[1];     // San Francisco
          const country = trimmed[3];
          setJobDetails({
            ...jobDetail,
            city,
            country,
            location: address,
            lat:latitude,
            lng:longitude
          })
        }

      } else {
        console.log('No address found');
      }
    } catch (error) {
      console.error('Error fetching address:', error);
    }
  };



  const renderDocName =()=>{
    const docName = jobDetail.documents?.map((res:{name:string})=>{return res?.name })
    return docName.join(', ');
  }

  const uploadPdf = pdf => {
    setLoading(true)
    const formData = new FormData();
   

    formData.append('document', {
      uri: pdf.uri, // must be a valid file URI (e.g. from document picker)
      type: 'application/pdf',
      name: pdf.name || 'document.pdf',
    });

    uploadImageToServer(formData).then(res => {
      // setDetail({
      //   ...detail,
      //   consultancyImages: [res?.data?.documentUrl],
      // });
      const newDoc = {
        name: res?.data?.documentName || 'unknown.png',
        url: res?.data?.documentUrl,
        publicId: res?.data.publicId,
        thumbnailUrl:res?.data?.thumbnailUrl,
        thumbnailPublicId:res?.data?.thumbnailPublicId,
      };

      setJobDetails(prev => ({
        ...prev,
        documents: [...prev.documents, newDoc],
      }));
      setLoading(false);
      // setLoading(false);
      // setInfo({
      //   ...info,
      //   userProfile: res?.data?.documentUrl,
      // });
      // console.log('uploadImageToServer', res?.data);
    });
  };

  const handlePostPress =async () => {
    if (!jobDetail.displayImages?.length) return alert("Select Image")
    if (jobDetail.jobName == '') return alert("Enter Job Name")
    if (jobDetail.location == '') return alert("Enter Location")
    if (jobDetail.country == '') return alert("Enter Country")
    if (jobDetail.city == '') return alert("Enter City")
    if (jobDetail.description == '') return alert("Enter Job Description")
    if (jobDetail.deadlineOfBidding =='') return alert("Select Deadline for bidding")
    if (!jobDetail.documents?.length) return alert("Select Document")
   
   
      setLoading(true)
      
      // const body = {...jobDetail,country:'Pakistan'}
      console.log("body",jobDetail);
      
  const result = await postJob(jobDetail)
  console.log("res",result?.data);
  setLoading(false)
  
      
  }



  return (
    <SafeAreaView style={styles.pageView}>
      <PostHeader
        onPostPress={handlePostPress}
        backgroundColor={colors.blue}
        bordercolor={colors.blue}
        textcolor={colors.white}
      />
      {isLoading && <Loader />}
      <ScrollView>
        {jobDetail?.displayImages?.length ?
          <RenderImages /> : <Pressable onPress={handleImagePicker} style={styles.boxview}>

            <ImageBackground style={styles.rectangle} source={images.Maskgroup}>
              <Image style={styles.camera} source={images.camimage} />
              <Text style={styles.text}>Add a new photo or video</Text>
            </ImageBackground>
          </Pressable>}

        <NewInput
          onChangeText={(jobName) => setJobDetails({
            ...jobDetail,
            jobName
          })}
          header={'Name of the Job *'}
          placeHolder={'Full Stack Developer'}
        />

        <NewInput
          onChangeText={(location) => setJobDetails({
            ...jobDetail,
            location
          })}
          value={jobDetail?.location}
          header={'Location *'}
          placeHolder={'Enter Address'}
        />

        <Text onPress={getLocation} style={styles.locationtext}>use current location</Text>

        <View style={styles.rowLocation}>
          <NewInput
            onChangeText={(country) => setJobDetails({
              ...jobDetail,
              country
            })}
            containerStyle={styles.input}
            value={jobDetail.country}
            header="Country"
            placeHolder={'Country '}
          />
          <NewInput
            onChangeText={(country) => setJobDetails({
              ...jobDetail,
              country
            })}
            containerStyle={styles.input}
            value={jobDetail.city}
            header="City"
            placeHolder={'City '}
          />
        </View>

        <NewInput
          onChangeText={(description) => setJobDetails({
            ...jobDetail,
            description
          })}
          multiline
          header={'Description *'}
          isLarge
          placeHolder={
            'I’m looking for recomme3dations for professionals who can help me with a few projects.'
          }
        />

        <NewInput
          header={'File types you can add'}
          placeHolder={jobDetail?.documents?.length ? renderDocName(): 'pdf, word,excel, power point, dwg, kml, kmz'}
          pdf={'Choose'}
          onPress={handlePicker}
        />
        <NewInput
          date
          value={jobDetail.deadline}
          onPress={toggleModal1}
          header={'Deadline for bidding'}
          placeHolder={'12/3/2023'}
        />

        <View style={styles.rowview}>
          <Text style={styles.botomtext}>25 character minimum</Text>
          <Text style={styles.botomtext}>0/750</Text>
        </View>

        <View style={styles.bottomtext}>
          <Text style={styles.tendertext}>Tender Secure</Text>
          <View style={styles.row}>
            <Image style={styles.camera} source={images.helpcircle} />
            <Switch
              style={{ transform: [{ scaleX: 0.6 }, { scaleY: 0.6 }] }}
              trackColor={{ false: '#ccc', true: '#81b0ff' }}
              thumbColor={isEnabled ? '#007AFF' : '#f4f3f4'}
              ios_backgroundColor="#ccc"
              onValueChange={toggleSwitch}
              value={isEnabled}
            />
            {/* <Image style={styles.onoff} source={images.onoff} /> */}
          </View>
        </View>

        <Pressable onPress={navigate('AddJobOwner')} style={styles.rowView}>
          <Image style={styles.camera} source={images.ProfileAdd} />
          <Text style={styles.addtext}>Add Contacts</Text>
          <Pressable onPress={toggleModal}>
            <Image style={styles.camera} source={images.helpcircle} />
          </Pressable>
        </Pressable>
      </ScrollView>

      <CalendarModal
        onDayPress={onDayPress}
        title="Calendar"
        setVisibility={setCalendar}
        visitbility={calendarVisbility}
        isService
      />
      <BottomSheet
        heading="Add Contact"
        visiblity={visitbility}
        setVisibility={toggleModal}
        children={
          <View style={styles.textview}>
            <Text style={styles.acounttext}>
              The people you add will not appear in your job posting. However,
              they can see the offers you receive and message the bidders with
              you. “By adding your partner or teammate, you can let them see all
              the offers.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default PostDetails;
