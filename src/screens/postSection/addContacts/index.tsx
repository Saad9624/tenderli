import React from 'react';
import styles from './styles';
import {SafeAreaView, Image, Text, View} from 'react-native';
import {images} from '../../../utils';
import {PostHeader} from '../../../components';
import {data} from './constant';
import {FlatList} from 'react-native';

const renderJobs = ({item}) => {
  return (
    <View style={styles.row}>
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
    </View>
  );
};
const AddContacts = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <View style={styles.addacountHeader}>
        <Image style={styles.close} source={images.close} />
        <Text style={styles.addText}>Add contact</Text>
        <Text style={styles.addText}></Text>
      </View>
      <View style={styles.searchbar}>
        <Image style={styles.searchimage} source={images.Frame} />
        <Text style={styles.search}>Search by name</Text>
      </View>

      <FlatList renderItem={renderJobs} data={data} />
    </SafeAreaView>
  );
};

export default AddContacts;
