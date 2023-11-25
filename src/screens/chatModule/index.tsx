import {View, Text, SafeAreaView, FlatList} from 'react-native';
import React, {useState} from 'react';
import styles from './styles';
import {TabBar} from '../../common';
import {SearchBar} from '../../components';
import {renderJobs} from '../myOffers/addJobOwner';
import {data} from '../postSection/addContacts/constant';
import {globalContainer} from '../../utils/contants';
import {images} from '../../utils';
import {MyJobItem} from '../../listItems';

const ChatLandingScreen = () => {
  const [tab, setTab] = useState('Timeline');

  const getValue = e => {
    setTab(e);
  };

  console.log('tab', tab);

  return (
    <SafeAreaView style={globalContainer}>
      <SearchBar showEdit mainText="Search messages" />
      <TabBar
        tabs={[
          {
            tab: 'Inbox',
          },
          {
            tab: 'Offers',
          },
        ]}
        getValue={getValue}
      />
      {tab == 'Timeline' && (
        <FlatList style={{flex: 1}} renderItem={renderJobs} data={data} />
      )}
      {tab == 'Chat' &&
        [images.myJob, images.myJob2].map(res => {
          return <MyJobItem isOffer item={res} />;
        })}
    </SafeAreaView>
  );
};

export default ChatLandingScreen;
