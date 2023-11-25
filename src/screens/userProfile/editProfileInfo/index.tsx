import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, View, Image, ScrollView} from 'react-native';
import {BreadCrumb, Button, ProfileHeader} from '../../../components';
import {colors, images} from '../../../utils';
import {NewInput} from '../../../common';

const EditProfileInfo = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ScrollView>
        <ProfileHeader centerheading="Edit Profile Info" />
        <View style={styles.jView}>
          <Text style={styles.jtext}>J</Text>
          <View style={styles.addtab}>
            <Image style={styles.cameraimage} source={images.camimage} />
            <Text style={styles.add}>Add</Text>
          </View>
        </View>

        <BreadCrumb heading="About Me" />
        <NewInput header={'First Name'} placeHolder={'John'} />
        <NewInput header={'Last Name'} placeHolder={'Dailey'} />
        <NewInput
          isChange
          header={'Email Address'}
          placeHolder={'JohnDailey@gmail.com'}
        />
        <NewInput
          isChange
          header={'Phone Number'}
          placeHolder={'+180 8900 7856 6778'}
        />
        <NewInput isRemove header={'Government ID'} placeHolder={'Provided'} />
        <NewInput
          header={'About'}
          isLarge
          multiline
          placeHolder={'Add about yourself'}
        />
        <NewInput header={'Education'} placeHolder={'Add you education'} />
        <BreadCrumb heading="Company Details" />
        <NewInput header={'Job Title'} placeHolder={'Add your job title'} />
        <NewInput
          header={'Company name'}
          placeHolder={'Add your company name'}
        />
        <BreadCrumb heading="Talent Information" />
        <NewInput header={'Skill name'} placeHolder={'Add your skill'} />
        <NewInput header={'Skill name'} placeHolder={'Add your skill'} />
      </ScrollView>

      <Button
        text="Save Profile"
        backgroundColor={colors.blue}
        textColor={colors.white}
        borderColor={colors.blue}
      />
    </SafeAreaView>
  );
};

export default EditProfileInfo;
