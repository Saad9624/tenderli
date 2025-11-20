import React, { useEffect, useState } from 'react';
import styles from './styles';
import { SafeAreaView, ScrollView, View } from 'react-native';
import { colors, images } from '../../../utils';
import Tab from '../../../components/tab';
import PostItem from '../../../components/postItem';
import SearchBar from '../../../components/searchBar';
import { data } from './constant';
import { FlatList } from 'react-native';
import Jobs from '../jobs';
import { postData } from '../../../utils/contants';
import { getAllStreams, getConnectionsRequests } from '../../../api/api';
import { Loader } from '../../../components';
import { useIsFocused } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { setConnectionList } from '../../../container/counterSlice';

const HomePage = () => {
  const [tab, setTab] = useState(0);
  const [allStreams, setStream] = useState(null);
  const [isLoading, setLoading] = useState(true);
  const isFocused = useIsFocused();
  const { token } = useSelector(state => state.CounterReducer);
  const { connectionList } = useSelector(state => state.CounterReducer);
  const dispatch = useDispatch();

  useEffect(() => {
    const getData = async () => {
      const result = await getAllStreams();
      setLoading(false)
      if (result?.data?.success) {
        setStream(result?.data?.tweets)
      }
    }

    getData()
    getAllConnectionsRequest()
  }, [isFocused])

  const getAllConnectionsRequest = async () => {
    const result = await getConnectionsRequests(token);
    setLoading(false)
    if (result?.data?.success) {
      dispatch(setConnectionList(result?.data?.connections))
    }
  }

  const onPressTab = val => (e: any) => setTab(val);
  return (
    <SafeAreaView style={styles.pageView}>
      <SearchBar
        mainText="Search"
        subText="People Company . Event"
        image={images.Frame}
      />

      <View style={styles.tabView}>
        <Tab
          onPress={onPressTab(0)}
          text="Stream"
          image={images.stream}
          backgroundcolor={tab == 0 ? colors.blue : colors.white}
          borderColor={colors.blue}
          textcolor={tab == 0 ? colors.white : colors.blue}
          tintColor={tab == 0 ? colors.white : colors.blue}
        />
        <Tab
          onPress={onPressTab(1)}
          text="Jobs"
          backgroundcolor={tab == 1 ? colors.blue : colors.white}
          image={images.work}
          borderColor={colors.blue}
          textcolor={tab == 1 ? colors.white : colors.blue}
          tintColor={tab == 1 ? colors.white : colors.blue}
        />
      </View>

      {tab == 0 ? <View>
        {isLoading ? <Loader /> :
          <FlatList
            contentContainerStyle={{ paddingBottom: 300 }}
            data={allStreams}
            renderItem={({ item, index }) => (
              <PostItem
                showLikesAndComment={true}
                fetchAllConnections={getAllConnectionsRequest}
                index={index}
                showRequestStatus={!item?.isCompany}
                item={item}
                username={item?.isCompany ? item?.user?.companyName : item.user?.fullName || '-'}
                designation={item?.isCompany ? '' : item?.user?.jobTitle}
                companyname={item?.isCompany ? '' : item?.user?.companyName}
                description={item.text}
                image={item?.isCompany ? item?.author?.image : item?.user?.profileImage}
                connect={'Connect'}
              />
            )}
          />}
      </View> :
        <Jobs />}
    </SafeAreaView>
  );
};

export default HomePage;
