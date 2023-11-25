import React, {useState} from 'react';
import styles from './styles';
import {SafeAreaView, ScrollView, View} from 'react-native';
import {colors, images} from '../../../utils';
import Tab from '../../../components/tab';
import PostItem from '../../../components/postItem';
import SearchBar from '../../../components/searchBar';
import {data} from './constant';
import {FlatList} from 'react-native';
import Jobs from '../jobs';
import {postData} from '../../../utils/contants';

const HomePage = () => {
  const [tab, setTab] = useState(0);

  const renderItem = ({item, index}) => {
    return (
      <PostItem
        index={index}
        item={item}
        username={item.username}
        designation={item.designation}
        companyname={item.companyname}
        description={item.description}
        image={item.image}
        connect={item.text}
      />
    );
  };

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

      {tab == 0 ? (
        <FlatList
          contentContainerStyle={{paddingBottom: 100}}
          data={postData}
          renderItem={renderItem}
        />
      ) : (
        <Jobs />
      )}
    </SafeAreaView>
  );
};

export default HomePage;
