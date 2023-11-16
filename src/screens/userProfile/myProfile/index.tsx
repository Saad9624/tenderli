import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, View, Image, ScrollView} from 'react-native';
import {DescriptionBox, Input} from '../../../components';
import {images, colors} from '../../../utils';
import BreadCrum from '../../../components/breadCrumb';
import {data, company, talent} from './constant';
import {FlatList} from 'react-native';
import {NewInput} from '../../../common';
const renderItem = ({item}) => {
  return (
    <Input
      tabHeader={item.tabheader}
      placeHolder={item.tabinput}
      headrefontsize={12}
      borderheight={50}
      borderColor={colors.category}
      textcolor={colors.gray3}
      textfontsize={12}
    />
  );
};

const MyProfile = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <Text style={styles.edit}>Edit</Text>
      <ScrollView>
        <View style={styles.jView}>
          <Text style={styles.jtext}>J</Text>
          <View style={styles.addtab}>
            <Image style={styles.cameraimage} source={images.camera} />
            <Text style={styles.add}>Add</Text>
          </View>
        </View>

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
          header="About"
          isLarge
          multiline
          placeHolder="Add about yourself"
        />

        <NewInput header="Job Title" placeHolder="Add your job title" />
        <NewInput header="Education" placeHolder="Add you education" />

        <BreadCrum heading="Company" />
        <NewInput header="Company name" placeHolder="Add your company name" />

        <BreadCrum heading="Talent Information" addmore />

        <NewInput header="Skill name" placeHolder="Add your skill" />
        <NewInput header="Skill name" placeHolder="Add your skill" />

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
