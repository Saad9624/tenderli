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
      headrefontsize={12}
      borderheight={50}
      borderColor={colors.category}
      textcolor={colors.gray3}
      textfontsize={12}
      tabHeader={item.header}
      placeHolder={item.inputtext}
      changeremove="Change"
    />
  );
};

const EditProfileInfo = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader centerheading="Edit Profile Info" />
      <View style={styles.jView}>
        <Text style={styles.jtext}>J</Text>
        <View style={styles.addtab}>
          <Image style={styles.cameraimage} source={images.camimage} />
          <Text style={styles.add}>Add</Text>
        </View>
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
