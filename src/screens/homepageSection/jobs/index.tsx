import React from 'react';
import styles from './styles';
import {SafeAreaView, ScrollView, View,} from 'react-native';
import {colors, images} from '../../../utils';
import HomePageHeader from '../../../components/homepageHeader';
import Tab from '../../../components/tab';
import HomeJobsPortal from '../../../components/homeJobsPortal';
import {JobRequest, JobCategories, HiringItem} from '../../../components';
import { data } from './constant';
import { FlatList } from 'react-native';
const Jobs = () => {

  const renderItem = ({item})=>{
    return(
      <HiringItem
      main={item.main}
      sub="Lorem Ipsum is simply dummy text of the printing and
    typesetting industry."
      location="Islamabad, Pakistan"
      date="18-23 Dec"
      image={images.graphicCard}
    />
    )
  }
  return (
    <SafeAreaView style={styles.pageView}>
      <HomePageHeader
        mainText="Search"
        subText="People.Company.Event"
        image={images.Frame}
      />
      <ScrollView>
        <View style={styles.tabView}>
          <Tab
            text="Stream"
            backgroundcolor={colors.white}
            image={images.stream}
            tintColor={colors.blue}
            borderColor={colors.blue}
            textcolor={colors.blue}
          />
          <Tab
            text="Jobs"
            backgroundcolor={colors.blue}
            image={images.work}
            borderColor={colors.blue}
            textcolor={colors.white}
            tintColor={colors.white}
          />
        </View>
        <HomeJobsPortal />
        <JobCategories />

        <JobRequest mainText="Job Requests" subText="07 Sub-Categories" />

        <FlatList
        data={data}
        renderItem={renderItem}
        />
        {/* <HiringItem
          main="Looking for a Graphic Designer"
          sub="Lorem Ipsum is simply dummy text of the printing and
        typesetting industry."
          location="Islamabad, Pakistan"
          date="18-23 Dec"
          image={images.graphicCard}
        />
         <HiringItem
          main="Hiring a Digital Marketing Specialist"
          sub="Lorem Ipsum is simply dummy text of the printing and
        typesetting industry."
          location="Lahore, Pakistan"
          date="01- 05 Sep"
          image={images.digimarket}
        /> */}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Jobs;
