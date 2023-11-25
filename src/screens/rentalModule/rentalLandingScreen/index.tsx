import React from 'react';
import styles from './styles';
import {SafeAreaView, Image, View, Text} from 'react-native';
import {Button, ProfileHeader} from '../../../components';
import {colors, images} from '../../../utils';
import {FlatList} from 'react-native';
import {data} from '../../userProfile/providingStartScreen/constant';

const renderItem = ({item}) => {
  return (
    <View style={styles.textView}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.details}>{item.details}</Text>
    </View>
  );
};

const ProvidingStartScreen = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <TenderHeader />

      <FlatList data={data} renderItem={renderItem} />

      <Button
        route={'UserServiceProvider'}
        backgroundColor={colors.blue}
        textColor={colors.white}
        text="Get Started"
        borderColor={colors.blue}
      />
    </SafeAreaView>
  );
};

export default ProvidingStartScreen;

export const TenderHeader = () => {
  return (
    <View>
      <View style={styles.backView}>
        <ProfileHeader />
        <View style={{flex: 1, flexDirection: 'row'}}>
          <View
            style={{
              flex: 1,
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingVertical: 20,
            }}>
            <Image
              style={{width: 20, height: 20, marginRight: -50}}
              source={images.userSaad}
            />
            <Image
              style={{width: 20, height: 20, marginRight: -20}}
              source={images.userSaad}
            />
            <Image style={{width: 50, height: 50}} source={images.userSaad} />
            <Image style={{width: 30, height: 30}} source={images.userSaad} />
          </View>
          <View style={{flex: 2}}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-around',
              }}>
              <Image style={{width: 30, height: 30}} source={images.userSaad} />
              <Image style={{width: 30, height: 30}} source={images.userSaad} />
            </View>

            <Image style={styles.screen} source={images.onBoarding} />
          </View>
          <View
            style={{
              flex: 1,
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingVertical: 20,
            }}>
            <Image
              style={{width: 20, height: 20, marginRight: 50}}
              source={images.userSaad}
            />
            <Image
              style={{width: 50, height: 50, marginRight: 20}}
              source={images.userSaad}
            />
            <Image style={{width: 30, height: 30}} source={images.userSaad} />
            <Image style={{width: 20, height: 20}} source={images.userSaad} />
          </View>
        </View>
      </View>
      <View style={styles.logoView}>
        <Image style={styles.logo} source={images.tenderly} />
        <Text style={styles.text}>Providing an Unforgettable Experience</Text>
      </View>
    </View>
  );
};
