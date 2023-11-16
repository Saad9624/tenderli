import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, View, Image, ScrollView} from 'react-native';
import {Button, ProfileHeader, UserBottomTab} from '../../../components';
import {colors, images} from '../../../utils';
import {data} from './constant';
import {FlatList} from 'react-native';

const renderItem = ({item}) => {
  return <Text style={styles.priority}>{item.text}</Text>;
};
const BecomeMember = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader
        centerheading="Become a Premium Member"
        subheading="Currently you’re using free account."
      />
      <View style={styles.offerView}>
        <Image style={styles.crown} source={images.crown} />
        <Text style={styles.monthly}>Monthly Premium Offer</Text>

        <FlatList data={data} renderItem={renderItem} />
        <Text style={styles.charges}>$ 9.99 / Month</Text>

        <Button textColor={'white'} style={styles.btun} text={'Choose Plan'} />
      </View>
    </SafeAreaView>
  );
};

export default BecomeMember;
