import React, {useState} from 'react';
import styles from './styles';
import {
  SafeAreaView,
  Text,
  View,
  Image,
  ScrollView,
  Pressable,
} from 'react-native';
import {Button, ProfileHeader, UserBottomTab} from '../../../components';
import {colors, images} from '../../../utils';
import {data} from './constant';
import {FlatList} from 'react-native';
import Tab from '../../../components/tab';

const renderItem = ({item}) => {
  return <Text style={styles.priority}>{item.text}</Text>;
};
const BecomeMember = () => {
  const [tab, setTab] = useState(false);
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader
        centerheading="Become a Premium Member"
        subheading="Currently you’re using free account."
      />
      <View style={styles.tabView}>
        <Pressable
          onPress={() => setTab(false)}
          style={[
            styles.tab1,
            {backgroundColor: !tab ? colors.blue : 'white'},
          ]}>
          <Text
            style={[
              styles.tabText,
              {
                color: !tab ? 'white' : '#828282',
              },
            ]}>
            Monthly
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setTab(true)}
          style={[styles.tab1, {backgroundColor: tab ? colors.blue : 'white'}]}>
          <Text
            style={[
              styles.tabText,
              {
                color: tab ? 'white' : '#828282',
              },
            ]}>
            Yearly
          </Text>
        </Pressable>
      </View>
      <View style={styles.offerView}>
        <Image style={styles.crown} source={images.crown} />
        <Text style={styles.monthly}>
          {tab ? 'Annual' : 'Monthly'} Premium Offer
        </Text>

        <FlatList data={data} renderItem={renderItem} />
        <Text style={styles.charges}>
          {!tab ? '$ 9.99 / Month' : '$ 99.9 Yearly'}
        </Text>

        <Button textColor={'white'} style={styles.btun} text={'Choose Plan'} />
      </View>
    </SafeAreaView>
  );
};

export default BecomeMember;
