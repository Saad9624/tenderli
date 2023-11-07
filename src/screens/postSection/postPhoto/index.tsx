import React from 'react';
import styles from './styles';
import {SafeAreaView, Image, Text} from 'react-native';
import {PostHeader} from '../../../components';
import PostComponent from '../../../components/postComponents';
import {data} from './constant';
import {FlatList} from 'react-native';
import {colors, images} from '../../../utils';

const renderItem = ({item}) => {
  return ( 
  <PostComponent text={item.jobitem} image={item.images} />
  );
};
const PostPhotos = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <PostHeader bordercolor={colors.border} textcolor={colors.gray3} />

      <Text style={styles.text}>What do you want to post with us?</Text>
      <Image style={styles.camp} source={images.camp} />

      <FlatList data={data} renderItem={renderItem} numColumns={3} />
    </SafeAreaView>
  );
};

export default PostPhotos;
