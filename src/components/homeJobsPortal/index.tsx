import React, {useState} from 'react';
import {View, Text, Image, Pressable} from 'react-native';
import styles from './styles';
import {colors, images} from '../../utils';
import {FlatList} from 'react-native';
import {jobs} from './constant';

const HomeJobsPortal = ({data, getSelectedTab}) => {
  const [selectedTab, setTab] = useState(0);
  const onPress = (val, item) => (e: any) => {
    setTab(val);
    getSelectedTab && getSelectedTab(item);
  };

  const renderitem = ({item, tintcolor, index}) => {
    return (
      <Pressable
        onPress={onPress(index, item)}
        key={item.jobs}
        style={styles.jobsView}>
        <Image
          style={[
            styles.jobsimage,
            {tintColor: index == selectedTab ? colors.blue : '#717171'},
          ]}
          source={item.image}
        />
        <Text
          style={[
            styles.text,
            {
              color: index == selectedTab ? colors.blue : '#717171',
            },
          ]}>
          {item.jobs}
        </Text>

        <View
          style={{
            backgroundColor: index == selectedTab ? colors.blue : 'transparent',
            height: 2,
            width: 35,
            marginTop: 10,
            marginBottom: -15,
          }}
        />
      </Pressable>
    );
  };
  return (
    <View>
      <FlatList
        scrollEnabled={false}
        renderItem={renderitem}
        data={data ? data : jobs}
        numColumns={3}
      />
    </View>
  );
};

export default HomeJobsPortal;
