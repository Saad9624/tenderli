import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, View, Image} from 'react-native';
import {BreadCrumb, Button, Input, ProfileHeader} from '../../../components';
import {colors, images} from '../../../utils';
import {data} from './constant';
import {FlatList} from 'react-native';

const renderItem = ({item}) => {
  return (
    <Input
      tabHeader={item.header}
      placeHolder={item.inputtext}
      changeremove="Change"
    />
  );
};

const EditProfileInfo = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader mainheading="Edit Profile Info" />
      <View style={styles.jView}>
        <Text style={styles.jtext}>J</Text>
      </View>
      <View style={styles.addtab}>
        <Image style={styles.camera} source={images.camera} />
        <Text style={styles.addtext}>Add</Text>
      </View>
      <BreadCrumb heading="About Me" />
      <FlatList data={data} renderItem={renderItem} />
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
