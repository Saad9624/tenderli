import React, {useEffect, useState} from 'react';
import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from 'react-native';
import {NewInput} from '../../../common';
import BreadCrum from '../../../components/breadCrumb';
import {images} from '../../../utils';
import styles from './styles';
import {hitSlop} from '../../../utils/contants';
import {navigate} from '../../../navigation/navigationService';
import {Loader, ProfileHeader} from '../../../components';
import {getLoggedInDetails} from '../../../api/api';
import {useSelector} from 'react-redux';
import {USER} from '../../../container/counterSlice';
import {useIsFocused} from '@react-navigation/native';

const MyProfile = () => {
  const user = useSelector(USER);
  const [isLoading, setLoading] = useState(false);
  const isFocused = useIsFocused();
  const [data, setData] = useState({});

  useEffect(() => {
    getDetails();
  }, [isFocused]);

  const getDetails = () => {
    setLoading(true);
    getLoggedInDetails(user?._id).then(res => {
      console.log('res', res?.data);

      if (res?.data?.success) {
        setData(res?.data.user);
      }
      setLoading(false);
    });
  };
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader isEdit />
      {isLoading && <Loader />}
      <ScrollView>
        {/* <View style={styles.jView}>
          <Text style={styles.jtext}>J</Text>
          <View style={styles.addtab}>
            <Image style={styles.cameraimage} source={images.camera} />
            <Text style={styles.add}>Add</Text>
          </View>
        </View> */}

        <Pressable>
          <Image source={{uri: data?.profileImage}} style={styles.jView} />
        </Pressable>

        <BreadCrum heading="Your Profile" />
        <Text style={styles.info}>
          The information you share will be used across Tenderely to help users
          and followers get to know you.
        </Text>
        <View style={styles.verifyView}>
          <Image style={styles.shieldimage} source={images.shieldcheck} />
          <View style={styles.columnView}>
            <Text style={styles.phone}>Phone Number Verified</Text>

            <Text style={styles.text}>
              Unverified phone number accounts can’t be registered or get full
              access.
            </Text>
          </View>
        </View>
        <BreadCrum heading="About Me" />
        <NewInput
          value={data?.aboutMe}
          header="About"
          isLarge
          multiline
          placeHolder="Add about yourself"
        />

        <NewInput
          value={data?.jobTitle}
          header="Job Title"
          placeHolder="Add your job title"
        />
        <NewInput
          value={data?.education}
          header="Education"
          placeHolder="Add you education"
        />

        <BreadCrum heading="Company" />
        <NewInput
          value={data?.education}
          header="Company name"
          placeHolder="Add your company name"
        />

        <BreadCrum heading="Talent Information" />

        <NewInput
          value={data?.education}
          header="Skill name"
          placeHolder="Add your skill"
        />

        <BreadCrum heading="Accounts " />
        <View style={styles.row}>
          <View style={styles.column}>
            <Image style={styles.imageview} source={images.lockicon} />
            <Text style={styles.freeze}>Freeze my account</Text>
          </View>

          <Text style={styles.frezedelet}>Freeze</Text>
        </View>
        <View style={styles.row}>
          <View style={styles.column}>
            <Image style={styles.imageview} source={images.trash} />
            <Text style={styles.freeze}>Delete my account</Text>
          </View>
          <Text style={styles.delete}>Delete</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default MyProfile;
