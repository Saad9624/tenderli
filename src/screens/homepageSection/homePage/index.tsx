import React from 'react';
import styles from './styles';
import {SafeAreaView,View} from 'react-native';
import AuthHeader from '../../../components/authHeader';
import Button from '../../../components/button';
import {colors, images} from '../../../utils';
import Input from '../../../components/input';
import HomePageHeader from '../../../components/homepageHeader';
import Tab from '../../../components/tab';

const HomePage = () => {
  return (
    <SafeAreaView style={styles.pageView}>
<HomePageHeader mainText="Search"
subText="People.Company.Event"
image={images.Frame}/>
<View style={styles.tabView}>
<Tab text="Stream"
backgroundcolor={colors.blue}
image={images.Frame}
borderColor={colors.blue}
textcolor={colors.white}/>
<Tab text="Jobs"
backgroundcolor={colors.white}
image={images.Frame}
borderColor={colors.blue}
textcolor={colors.blue}/>

</View>
    </SafeAreaView>
      );
    };
    
    export default HomePage;