import React, {useState} from 'react';
import styles from './styles';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  Switch,
  Text,
  View,
} from 'react-native';
import {Line, ProfileHeader} from '../../../components';
import BreadCrum from '../../../components/breadCrumb';
import {data, reminders} from './constant';
import {FlatList} from 'react-native';
import {BottomSheet} from '../../../common';
import {colors, fonts} from '../../../utils';
import {WIDTH} from '../../../utils/contants';
import fontSize from '../../../utils/fontSize';

const NotificationSettings = () => {
  const [visiblity, setVisibility] = useState(false);
  const [heading, setHeading] = useState('Message Notification');
  const [isEnabled, setIsEnabled] = useState(true);
  const toggleSwitch = () => setIsEnabled(previousState => !previousState);

  const toggleModal = () => setVisibility(!visiblity);

  const renderSetting = ({item}) => {
    const handleNotification = item => (e: any) => {
      setHeading(item.accountinfo);

      toggleModal();
    };
    return (
      <Pressable onPress={handleNotification(item)} style={styles.rowview}>
        <View style={styles.column}>
          <Text style={styles.policyitem}>{item.accountinfo}</Text>
          <Text style={styles.email}>{item.detail}S</Text>
        </View>
        <Text style={styles.edit}>Edit</Text>
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader centerheading="Notification Settings" />
      <BreadCrum heading="Account activity and policies" />
      <ScrollView>
        <Text style={styles.details}>
          Confirm your bookings and account activity, and learn about important
          Tenderely policies.
        </Text>

        <FlatList
          nestedScrollEnabled={false}
          data={data}
          renderItem={renderSetting}
        />
        <Line />
        <BreadCrum heading="Reminders" />
        <Text style={styles.details}>
          Get important reminders about your deadlines, listing and account
          activity.
        </Text>
        <FlatList
          nestedScrollEnabled={false}
          data={reminders}
          renderItem={renderSetting}
        />
      </ScrollView>
      <BottomSheet
        heading={heading}
        visiblity={visiblity}
        setVisibility={toggleModal}
        children={
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: 20,
              justifyContent: 'space-between',
              width: WIDTH,
              marginTop: 20,
              marginBottom: 150,
            }}>
            <Text
              style={{
                color: 'black',
                fontFamily: fonts.medium,
                fontSize: fontSize.medium,
              }}>
              Push Notification
            </Text>

            <Switch
              style={{transform: [{scaleX: 0.86}, {scaleY: 0.8}]}}
              trackColor={{false: '#767577', true: '#f5f5f5'}}
              thumbColor={isEnabled ? '#d9d9d9' : colors.blue}
              ios_backgroundColor="#d3d3d3s"
              onValueChange={toggleSwitch}
              value={isEnabled}
            />
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default NotificationSettings;
