import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, ActivityIndicator } from 'react-native';
import styles from './styles';
import { FlatList } from 'react-native';
import { colors } from '../../utils';
import { getCategories } from '../../api/api';

const JobCategories = ({ tab, data, getSelectedCategory, selectedCategoryId, isLoading }) => {


  const [selectedTab, setTab] = useState(0);
  const onPress = (val, item) => (e: any) => {
    getSelectedCategory(item);
    setTab(item?.categoryName);
  };

  if (isLoading) return <View style={styles.loadingView}>
    <ActivityIndicator />
  </View>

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
        renderItem={({ item, index }) => {
          const isSelected = selectedTab === item?.categoryName;

          return(
            <Pressable
              key={item.id}
              onPress={onPress(index, item)}
              style={styles.categoryView}>
              <Text
                style={[
                  styles.jobsView,
                  {
                    color: isSelected ? 'black' : '#717171',
                  },
                ]}>
                {item.categoryName}
              </Text>
              <View
                style={{
                  backgroundColor: isSelected ? 'black' : 'transparent',
                  height: 2,
                  width: 45,
                  marginTop: 10,
                  marginBottom: -5,
                  alignSelf: 'center',
                  borderRadius: 5,
                }}
              />
            </Pressable>
          )
        }}
        data={data}
      />
    </View>
  );
};

export default JobCategories;
