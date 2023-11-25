import {View, Text, SafeAreaView, FlatList, ScrollView} from 'react-native';
import React, {useState} from 'react';
import styles from './styles';
import {PostItem, ProfileHeader} from '../../../components';
import {PortfolioTab, ProfileTabs, UserHeader} from '../../../common';
import {globalContainer, postData, userTabs} from '../../../utils/contants';
import About from './about';
import Consultant from './consultantTab';
const ViewUserDetail = () => {
  const [tab, setTab] = useState(userTabs[0].tabHeading);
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
    <SafeAreaView style={globalContainer}>
      <ProfileHeader />
      <ScrollView>
        <UserHeader
          data={{
            userName: 'Saad',
            provider: 'Project Resource Manager ',
          }}
        />
        <ProfileTabs getTab={getTab} data={userTabs} />
        {tab == userTabs[0].tabHeading && <About />}
        {tab == userTabs[1].tabHeading && (
          <FlatList data={postData} renderItem={renderItem} />
        )}
        {tab == userTabs[2].tabHeading && <Consultant />}
        {tab == userTabs[3].tabHeading && <PortfolioTab />}
      </ScrollView>
    </SafeAreaView>
  );
};

export default ViewUserDetail;
