import React from 'react';
import styles from './styles';
import {SafeAreaView, Image, Text, View} from 'react-native';
import {images} from '../../../utils';
import { PostHeader ,PostItem} from '../../../components';
import {data} from './constant';
import {FlatList} from 'react-native';
  const renderItem = ({item}) => {
    return (
      <PostItem
        username={item.username}
        designation={item.designation}
        companyname={item.companyname}
        description={item.description}
        image={item.image}
        connect={item.text}
      />
    );
  };

const AddContacts = () => {
  return (
    <SafeAreaView style={styles.pageView}>
<PostHeader />
<View style={styles.searchbar}>
<Image style={styles.searchimage}source={images.Frame}/>
<Text style={styles.search}>Search by name</Text>
</View>
<FlatList data={data} renderItem={renderItem} />
    </SafeAreaView>
      );
    };
    
    export default AddContacts;