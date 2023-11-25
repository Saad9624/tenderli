import {Pressable, StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import {colors, fonts} from '../../utils';
import fontSize from '../../utils/fontSize';

const TabBar = ({getValue, tabs}) => {
  const [tab, setTab] = useState(true);
  const [tabsValue, setTabBar] = useState(tabs);

  return (
    <View style={styles.tabBar}>
      <Pressable
        onPress={() => {
          setTab(true);
          getValue('Timeline');
        }}
        style={[
          styles.tab,
          {
            borderBottomColor: tab ? colors.blue : '#ECECEC',
            borderBottomWidth: 4,
          },
        ]}>
        <Text
          style={[
            styles.tabText,
            {
              color: tab ? 'black' : '#828282',
            },
          ]}>
          Timeline
        </Text>
      </Pressable>
      <Pressable
        onPress={() => {
          setTab(false);
          getValue('Chat');
        }}
        style={[
          styles.tab,
          {
            borderBottomColor: !tab ? colors.blue : '#ECECEC',
            borderBottomWidth: 4,
          },
        ]}>
        <Text
          style={[
            styles.tabText,
            {
              color: !tab ? 'black' : '#828282',
            },
          ]}>
          Chat
        </Text>
      </Pressable>
    </View>
  );
};

export default TabBar;

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 30,

    marginHorizontal: 20,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomColor: '#ECECEC',
    borderBottomWidth: 5,
    paddingBottom: 15,
  },
  tabText: {
    color: 'black',
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
  },
});
