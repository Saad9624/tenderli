import {View, Text, StyleSheet, Pressable, FlatList, Image} from 'react-native';
import React, {useState} from 'react';
import {fonts} from '../../utils';
import fontSize from '../../utils/fontSize';

const CustomTabs = ({data, informationTab, documentTab}) => {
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
          keyExtractor={item => item.id}
          data={tabsData}
          numColumns={data?.length}
          renderItem={({item, index}) => {
            return (
              <Pressable
                onPress={onPressTab(index, item)}
                key={item.id}
                style={[styles.tabView, {}]}>
                <Image style={styles.image} source={item.image} />
                <View>
                  <Text
                    style={[
                      styles.tabText,
                      {
                        color: item.isSelected ? '#000000' : '#4F4F4F',
                      },
                    ]}>
                    {item.tabHeading}
                  </Text>
                  <View
                    style={{
                      borderBottomColor: item.isSelected
                        ? '#252525'
                        : 'transparent',
                      borderBottomWidth: 2,
                      width: 50,
                    }}
                  />
                </View>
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

export default CustomTabs;

const styles = StyleSheet.create({
  tabsContainer: {
    borderColor: '#DCDCDC',
    borderWidth: 1,
    marginVertical: 10,
    marginTop: 30,
    width: '100%',
    paddingTop: 20,
    paddingBottom: 10,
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
    paddingBottom: 10,
  },
  tabView: {
    flex: 1,
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 10,
  },
});
