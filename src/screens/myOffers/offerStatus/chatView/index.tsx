import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {EnterMessage} from '../../../chatModule/chat';
import {fonts} from '../../../../utils';
import fontSize from '../../../../utils/fontSize';

const ChatView = () => {
  return (
    <View style={{flex: 1}}>
      <Text style={styles.date}>June 12 ,2023</Text>
      <EnterMessage />
    </View>
  );
};

export default ChatView;

const styles = StyleSheet.create({
  date: {
    alignSelf: 'center',
    marginTop: 20,
    fontFamily: fonts.medium,
    fontSize: fontSize.small,
  },
});
