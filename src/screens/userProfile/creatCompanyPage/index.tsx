import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, Image, View, ScrollView} from 'react-native';
import ProfileHeader from '../../../components/profilHeader';
import {Input, Button, DescriptionBox} from '../../../components';
import {colors, images} from '../../../utils';
import TabHeader from '../../../components/tabheader';

const CreatCompanyPage = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader text="Create company page" />
      <ScrollView>
        <Text style={styles.upload}>Upload Company Logo</Text>
        <Input placeHolder="Add your organization name" tabHeader="Name" />
        <DescriptionBox
          tabHeader="About"
          placeHolder="Add about your organization"
        />
        <Input
          placeHolder="Add your company address"
          tabHeader="Company address"
        />
        <View style={styles.row}>
          <TabHeader
            tabHeader="Country"
            placeHolder="Select"
            image={images.action}
          />
          <TabHeader
            tabHeader="City"
            placeHolder="Select"
            image={images.action}
          />
        </View>

        <Input placeHolder="ex. Information services" tabHeader="Website" />
        <Input placeHolder="Begin with http:// or www." tabHeader="Industry" />
        <Input placeHolder="select size" tabHeader="Company size" />
        <Input
          placeHolder="Add Tagline"
          helpcircle={images.helpcircle}
          tabHeader="Tagline"
        />
        <View style={styles.rowView}>
          <Image style={styles.squarechkimage} source={images.checksquare} />
          <Text style={styles.text}>
            I verify that I am an authorized representative of this organization
            and have the right to act on its behalf in the creation and
            management of this page. The organization and I agree to the
            additional terms for Pages.
          </Text>
        </View>
        <Button
          text="Create Page"
          backgroundColor={colors.blue}
          borderColor={colors.blue}
          textColor={colors.white}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default CreatCompanyPage;
