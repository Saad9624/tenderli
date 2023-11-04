import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, View, Image} from 'react-native';
import {ProfileHeader, UserProfilTab} from '../../../components';
import {colors, images} from '../../../utils';
import {data} from './constant';
import {FlatList} from 'react-native';

const renderItem = ({item}) => {
  return <Text style={styles.priority}>{item.text}</Text>;
};
const BecomeMember = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader mainheading="Become a Premium Member" />
      <View style={styles.offerView}>
        <Image style={styles.crown} source={images.crown} />
        <Text style={styles.monthly}>Monthly Premium Offer</Text>

        <FlatList data={data} renderItem={renderItem} />
        <Text style={styles.charges}>$ 9.99 / Month</Text>

      </View>
      <UserProfilTab text="Choose Plan" backgroundcolor={colors.black} />
    </SafeAreaView>
  );
};

export default BecomeMember;
