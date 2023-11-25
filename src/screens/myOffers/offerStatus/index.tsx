import {
  View,
  Text,
  SafeAreaView,
  Pressable,
  Image,
  ScrollView,
} from 'react-native';
import React, {useState} from 'react';
import styles from './styles';
import {Line, ProfileHeader} from '../../../components';
import {colors, images} from '../../../utils';
import {ExtandableTab, TabBar} from '../../../common';
import {BidHeader} from '../../Jobs/bidRecieve';
import MilestoneView from './milestoneView';
import ChatView from './chatView';
import {globalContainer} from '../../../utils/contants';

const OfferStatus = () => {
  const [tab, setTab] = useState('Timeline');

  const getValue = e => {
    setTab(e);
  };
  return (
    <SafeAreaView style={globalContainer}>
      <ProfileHeader saveBtn btnText={'Support'} heading={'Project Status'} />
      <TabBar getValue={getValue} />
      <BidHeader inProgress showPrice style={styles.bidHeader} />
      {tab == 'Timeline' && <MilestoneView />}
      {tab == 'Chat' && <ChatView />}
    </SafeAreaView>
  );
};

export default OfferStatus;
