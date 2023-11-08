import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, View, Image, ScrollView} from 'react-native';
import {
  DescriptionBox,
  Input,
  ProfileHeader,
  UserBottomTab,
} from '../../../components';
import StepCount from '../../../components/stepCount';
import {colors, images} from '../../../utils';

import {data} from './constant';
import {FlatList} from 'react-native';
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
      image={item.image}
      imageHeight={16}
      imageWidth={16}
      helpcircle={item.helpimage}
    />
  );
};

const ProvidingExperience = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader centerheading="Providing Experience" />
      <ScrollView>
        <StepCount />
        <View style={styles.layoutview}>
          <View style={styles.layout}>
            <Image style={styles.layoutimage} source={images.layout} />
          </View>
          <Text style={styles.add}>Add image or video</Text>
        </View>

        <FlatList data={data} renderItem={renderItem} />

        <DescriptionBox
          tabHeader="Description"
          placeHolder="Add description"
          count="0/750 "
        />

        <UserBottomTab text="Next" backgroundcolor={colors.black} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProvidingExperience;
