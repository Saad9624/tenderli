import React from 'react';
import styles from './styles';
import {SafeAreaView, Image, Text, View, Pressable} from 'react-native';
import {FlatList} from 'react-native';
import {images} from '../../../utils';
import {data} from '../../postSection/addContacts/constant';
import {ProfileHeader} from '../../../components';
import {navigate} from '../../../navigation/navigationService';

const AddContacts = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader showClose heading={'Add Job Owner'} />
      <View style={styles.searchbar}>
        <Image style={styles.searchimage} source={images.Frame} />
        <Text style={styles.search}>Search by name</Text>
      </View>

      <FlatList renderItem={renderJobs} data={data} />
    </SafeAreaView>
  );
};

export default AddContacts;

export const renderJobs = ({item}) => {
  return (
    <Pressable onPress={navigate('Chat')} style={styles.row}>
      <View style={styles.rowView}>
        <Image style={styles.userimage} source={item.image} />
        <View style={styles.column}>
          <View style={styles.nameview}>
            <Text style={styles.username}>{item.username}</Text>
            <View style={styles.levelbar}>
              <Text style={styles.leveltext}>Level 1</Text>
            </View>
          </View>
          <Text style={styles.company}>{item.companyname}</Text>
        </View>
      </View>

      <Text style={styles.addtext}>{item.add}</Text>
    </Pressable>
  );
};
