import React, {useState} from 'react';
import styles from './styles';
import {SafeAreaView, Image, Text, View,Pressable} from 'react-native';
import {PostHeader} from '../../../components';
import PostComponent from '../../../components/postComponents';
import {data} from './constant';
import {FlatList} from 'react-native';
import {colors, images} from '../../../utils';
import {BottomSheet} from '../../../common';

const [visiblity, setVisibility] = useState(false);

const toggleModal = () => setVisibility(!visiblity);

const renderItem = ({item}) => {
  return (

  
  <PostComponent text={item.jobitem} image={item.image} />
  )
};
const PostPhotos = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <PostHeader bordercolor={colors.border} textcolor={colors.gray3} />

      <Text style={styles.text}>What do you want to post with us?</Text>
      <Image style={styles.camp} source={images.camp} />

      <FlatList data={data} renderItem={renderItem} numColumns={3} />
      {/* <BottomSheet
        heading="Job Request Categories"
        visiblity={visiblity}
        setVisibility={toggleModal}
        children={
          <PostComponent />
        }
      /> */}
    </SafeAreaView>
  );
};

export default PostPhotos;
