import {View, Text, SafeAreaView, FlatList} from 'react-native';
import React, {useState} from 'react';
import styles from './styles';
import {TabBar} from '../../common';
import {SearchBar} from '../../components';
import {renderJobs} from '../myOffers/addJobOwner';
import {data} from '../postSection/addContacts/constant';

const ChatLandingScreen = () => {
  const [tab, setTab] = useState('Timeline');

  const getValue = e => {
    setTab(e);
  };

  return (
    <SafeAreaView style={{flex: 1}}>
      <SearchBar showEdit mainText="Search messages" />
      <TabBar getValue={getValue} />
      <FlatList style={{flex: 1}} renderItem={renderJobs} data={data} />
    </SafeAreaView>
  );
};

export default ChatLandingScreen;
