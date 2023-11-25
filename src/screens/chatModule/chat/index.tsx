import {
  View,
  Text,
  SafeAreaView,
  Pressable,
  Image,
  TextInput,
} from 'react-native';
import React from 'react';
import styles from './styles';
import {
  AuthHeader,
  HeaderSection,
  ImageHeader,
  PostHeader,
  ProfileHeader,
} from '../../../components';
import CalendarHeader from 'react-native-calendars/src/calendar/header';
import {BidHeader} from '../../Jobs/bidRecieve';
import {images} from '../../../utils';
import {globalContainer} from '../../../utils/contants';

const Chat = () => {
  return (
    <SafeAreaView style={globalContainer}>
      <ProfileHeader
        showVideoBtn
        showClose
        style={styles.header}
        heading={'Messaging'}
      />
      <BidHeader showPrice style={styles.bidHeader} />
      <View style={styles.groupView}>
        <View style={{flexDirection: 'row', marginLeft: 15}}>
          {[
            images.courtney,
            images.userSaad,
            images.postuserimage,
            images.DarellS,
            images.JaneC,
          ].map((res, index) => {
            return (
              <Image
                source={res}
                key={res}
                style={[
                  styles.groupMembers,
                  {marginLeft: -15, zIndex: 1 * index},
                ]}
              />
            );
          })}
        </View>

        <Pressable>
          <Text style={styles.addContactPerson}>Add Contact Persons</Text>
        </Pressable>
      </View>
      <EnterMessage />
    </SafeAreaView>
  );
};

export default Chat;

export const EnterMessage = () => {
  return (
    <View style={styles.bottomView}>
      <Pressable style={styles.clipBtn}>
        <Image style={styles.clipImage} source={images.paperclip} />
      </Pressable>
      <View style={styles.inputBox}>
        <TextInput
          placeholderTextColor={'#828282'}
          style={styles.inputMsg}
          placeholder="Write a message"
        />
        <Image style={styles.sendImage} source={images.sendMsg} />
      </View>
    </View>
  );
};
