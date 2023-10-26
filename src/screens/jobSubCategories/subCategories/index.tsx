import React from 'react';
import styles from './styles';
import {SafeAreaView, ScrollView, View, Text, Image} from 'react-native';
import {images} from '../../../utils';
import {HomePageHeader, JobCategories, JobRequest} from '../../../components';
import {FlatList} from 'react-native';

 const subview=[
  {
  sub:"Sub-Category 1"
  },
  {
    sub:"Sub-Category 2"
    },
    {
      sub:"Sub-Category 3"
      },
      {
        sub:"Sub-Category 4"
        },
        {
          sub:"Sub-Category 5"
          },
        
                                
  ];

  const renderItem = ({item}) => {
    return (
      <View style={styles.followrow}>
      <Text style={styles.numberview}>{item.sub}</Text>
      <View style={styles.followingtab}>
        <Text style={styles.tabtext}>Following</Text>
      </View>
    </View>
      );
    };
    
const SubCategories = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ScrollView>
        <HomePageHeader
          mainText="Search"
          subText="People.Company.Event"
          image={images.Frame}
        />
        <JobCategories />

        <JobRequest mainText="Job Requests" subText="07 Sub-Categories" />
        <View style={styles.categoryView}>
          <View style={styles.row}>
            <Text style={styles.chooseView}>Choose Sub-Categories</Text>
            <Image style={styles.helpcircle} source={images.helpcircle}></Image>
          </View>
       
          <FlatList renderItem={renderItem} data={subview} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SubCategories;
