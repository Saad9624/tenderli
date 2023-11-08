import {View, Text, SafeAreaView, FlatList} from 'react-native';
import React from 'react';
import styles from './styles';
import {PostItem, ProfileHeader} from '../../../components';
import {ProfileTabs, UserHeader} from '../../../common';
import {postData, userTabs} from '../../../utils/contants';
import About from './about';
import Consultant from './consultantTab';
const ViewUserDetail = () => {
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
  return (
    <SafeAreaView style={{flex: 1}}>
      {/* <ProfileHeader /> */}
      {/* <UserHeader /> */}
      {/* <ProfileTabs data={userTabs} /> */}
      {/* <About /> */}
      {/* <FlatList data={postData} renderItem={renderItem} /> */}
      <Consultant />
    </SafeAreaView>
  );
};

export default ViewUserDetail;
