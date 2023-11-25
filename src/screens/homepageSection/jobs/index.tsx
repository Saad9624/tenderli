import React from 'react';
import styles from './styles';
import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from 'react-native';
import {colors, fonts, images} from '../../../utils';
import HomePageHeader from '../../../components/searchBar';
import Tab from '../../../components/tab';
import HomeJobsPortal from '../../../components/homeJobsPortal';
import {JobRequest, JobCategories, HiringItem} from '../../../components';
import {data} from './constant';
import {FlatList} from 'react-native';
import fontSize from '../../../utils/fontSize';
import {useNavigation} from '@react-navigation/native';
const Jobs = () => {
  const navigation = useNavigation();

  const renderItem = ({item}) => {
    return (
      <HiringItem
        jobtitle={item.main}
        detail={item.sub}
        location={item.location}
        date={item.date}
        image={item.image}
      />
    );
  };

  const handleOnMap = () => navigation.navigate('Maps');
  return (
    <SafeAreaView style={styles.pageView}>
      <HomeJobsPortal />
      <JobCategories />

      <JobRequest mainText="Job Requests" subText="07 Sub-Categories" />

      <FlatList
        contentContainerStyle={{paddingBottom: 100}}
        style={{zIndex: -121323}}
        data={data}
        renderItem={renderItem}
      />
      <MapSection onPress={handleOnMap} />
    </SafeAreaView>
  );
};

export default Jobs;

const MapSection = ({onPress}) => {
  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: colors.blue,
        position: 'absolute',
        bottom: 60,
        alignSelf: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 30,
        borderRadius: 100,
        paddingHorizontal: 20,
      }}>
      <Text
        style={{
          color: 'white',
          fontFamily: fonts.bold,
          fontSize: fontSize.medium,
          marginRight: 10,
        }}>
        Map
      </Text>
      <Image source={images.mapSection} style={{width: 20, height: 20}} />
    </Pressable>
  );
};
