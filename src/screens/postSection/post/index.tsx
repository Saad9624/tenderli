import React, {useState} from 'react';
import styles from './styles';
import {SafeAreaView, Text} from 'react-native';
import {PostHeader} from '../../../components';
import PostComponent from '../../../components/postComponents';
import {data} from './constant';
import {FlatList} from 'react-native';
import { colors } from '../../../utils';
import {BottomSheet} from '../../../common';

const [visiblity, setVisibility] = useState(false);

const toggleModal = () => setVisibility(!visiblity);

const renderItem = ({item}) => {
  return (
     <PostComponent
     text={item.jobitem} 
 image={item.image}/>
     );
};
const Post = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <PostHeader 
      bordercolor={colors.border}
      textcolor={colors.gray3}
       />
      <Text style={styles.text}>What do you want to post with us?</Text>

      <FlatList data={data} renderItem={renderItem} numColumns={3} />
    </SafeAreaView>
  );
};

export default Post;
