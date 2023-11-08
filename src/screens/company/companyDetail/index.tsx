import {View, Text, SafeAreaView, FlatList} from 'react-native';
import React, {useState} from 'react';
import styles from './styles';
import {PostItem, ProfileHeader} from '../../../components';
import {ProfileTabs, UserHeader} from '../../../common';
import {companyTabs, postData} from '../../../utils/contants';
import About from './about';
import Consultant from './services';
import Rentals from './rentals';

import {images} from '../../../utils';
const ViewUserDetail = () => {
  const [tab, setTab] = useState(companyTabs[0].tabHeading);
  const renderItem = ({item}) => {
    return (
      <PostItem
        postImageStyle={styles.postImageStyle}
        userPost
        style={styles.postItem}
        username={item.username}
        designation={item.designation}
        companyname={item.companyname}
        description={item.description}
        image={item.image}
      />
    );
  };
  const getTab = e => setTab(e);

  return (
    <SafeAreaView style={{flex: 1}}>
      <ProfileHeader />
      <UserHeader
        data={{
          image: images.companyHeader,
          userImage: images.companyHeader,
          isCompany: true,
          provider: 'IT Services & IT Consulting',
          userName: 'Zayn.vc Solutions',
        }}
      />
      <ProfileTabs getTab={getTab} data={companyTabs} />
      {tab == companyTabs[0].tabHeading && <About />}
      {tab == companyTabs[1].tabHeading && (
        <FlatList data={postData} renderItem={renderItem} />
      )}
      {tab == companyTabs[2].tabHeading && <Consultant />}
      {tab == companyTabs[3].tabHeading && <Rentals />}
    </SafeAreaView>
  );
};

export default ViewUserDetail;
