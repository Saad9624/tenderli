import {View, Text, StyleSheet, Pressable, FlatList, Image} from 'react-native';
import React, {useState} from 'react';
import {colors, fonts} from '../../utils';
import fontSize from '../../utils/fontSize';

const ProfileTabs = ({data, informationTab, documentTab}) => {
  const [tabsData, setTabsData] = useState(data);
  const [tab, setTab] = useState(data[0].tabHeading);

  const onPressTab = (index, item) => (e: any) => {
    const updatedData = tabsData.map((item, i) => ({
      ...item,
      isSelected: i === index,
    }));
    setTab(item.tabHeading);
    setTabsData(updatedData);
  };
  return (
    <View>
      <View style={styles.tabsContainer}>
        <FlatList
          scrollEnabled={false}
          keyExtractor={item => item.id}
          data={tabsData}
          numColumns={data?.length}
          renderItem={({item, index}) => {
            return (
              <Pressable
                onPress={onPressTab(index, item)}
                key={item.id}
                style={[
                  styles.tabView,
                  {
                    borderBottomColor: !item.isSelected
                      ? '#EFEFEF'
                      : colors.blue,
                    borderBottomWidth: !item.isSelected ? 1 : 2,
                  },
                ]}>
                <Text
                  style={[
                    styles.tabText,
                    {
                      color: !item.isSelected ? '#000000' : colors.blue,
                      fontFamily: !item.isSelected
                        ? fonts.regular
                        : fonts.semiBold,
                    },
                  ]}>
                  {item.tabHeading}
                </Text>
              </Pressable>
            );
          }}
        />
      </View>
      {tab == data[0].tabHeading && informationTab}
      {tab == data[1].tabHeading && documentTab}
    </View>
  );
};

export default ProfileTabs;

const styles = StyleSheet.create({
  tabsContainer: {
    width: '100%',
  },
  image: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
    marginRight: 10,
  },
  tabText: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
  },
  tabView: {
    flex: 1,
    flexDirection: 'row',
    borderColor: '#EFEFEF',
    borderBottomWidth: 1,
    paddingVertical: 15,
    borderTopColor: '#ECECEC',
    borderTopWidth: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
