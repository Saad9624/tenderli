import React from 'react';
import styles from './styles';
import {SafeAreaView, ScrollView, View} from 'react-native';
import {colors, images} from '../../../utils';
import HomePageHeader from '../../../components/homepageHeader';
import Tab from '../../../components/tab';
import PostItem from '../../../components/postItem';

const HomePage = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ScrollView>
        <HomePageHeader
          mainText="Search"
          subText="People.Company.Event"
          image={images.Frame}
        />

        <View style={styles.tabView}>
          <Tab
            text="Stream"
            backgroundcolor={colors.blue}
            image={images.stream}
            borderColor={colors.blue}
            textcolor={colors.white}
          />
          <Tab
            text="Jobs"
            backgroundcolor={colors.white}
            image={images.work}
            borderColor={colors.blue}
            textcolor={colors.blue}
          />
       
        </View>

        <PostItem
          username="Saad Khaliq"
          designation="Project Resource Manager |"
          companyname="CEE Solutions"
          description="Prototyping in UX design involves creating simplified
 versions of digital products to mimic how they will work and feel."
        />
        <PostItem
          username="Saad Khaliq"
          companyname="Cargo Line Technologies"
          description=" We've got something special in store for you!
         Join our super cool Slack community ."
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomePage;
