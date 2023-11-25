import React, {useState} from 'react';
import {View, Text, Pressable} from 'react-native';
import styles from './styles';
import {FlatList} from 'react-native';
import {colors} from '../../utils';

const categories = [
  {
    text: 'Construction',
  },
  {
    text: 'Insurance',
  },

  {
    text: 'Agriculture',
  },
  {
    text: 'Transportation',
  },
  {
    text: 'Translationn',
  },
];

const JobCategories = ({}) => {
  const [selectedTab, setTab] = useState(0);
  const onPress = val => (e: any) => setTab(val);

  const renderItem = ({item, index}) => {
    return (
      <Pressable onPress={onPress(index)} style={styles.categoryView}>
        <Text
          style={[
            styles.jobsView,
            {
              color: index == selectedTab ? 'black' : '#717171',
            },
          ]}>
          {item.text}
        </Text>
        <View
          style={{
            backgroundColor: index == selectedTab ? 'black' : 'transparent',
            height: 2,
            width: 45,
            marginTop: 10,
            marginBottom: -5,
            alignSelf: 'center',
            borderRadius: 5,
          }}
        />
      </Pressable>
    );
  };

  return (
    <View>
      <FlatList
        style={{
          borderBottomColor: colors.borderBottomColor,
          borderBottomWidth: 2,
          paddingStart: 15,
        }}
        showsHorizontalScrollIndicator={false}
        horizontal
        renderItem={renderItem}
        data={categories}
      />
    </View>
  );
};

export default JobCategories;
