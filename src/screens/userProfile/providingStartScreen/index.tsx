import React from 'react';
import styles from './styles';
import {SafeAreaView, Image, View, Text} from 'react-native';
import {Button, ProfileHeader} from '../../../components';
import {colors, images} from '../../../utils';
import {data} from './constant';
import {FlatList} from 'react-native';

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
      <View style={styles.backView}>
        <ProfileHeader />
        <Image style={styles.screen} source={images.screen} />
      </View>
      <View style={styles.logoView}>
        <Image style={styles.logo} source={images.tenderly} />
        <Text style={styles.text}>Providing an Unforgettable Experience</Text>
      </View>
      <FlatList data={data} renderItem={renderItem} />

      <Button
        backgroundColor={colors.blue}
        textColor={colors.white}
        text="Get Started"
        borderColor={colors.blue}
      />
    </SafeAreaView>
  );
};

export default ProvidingStartScreen;
