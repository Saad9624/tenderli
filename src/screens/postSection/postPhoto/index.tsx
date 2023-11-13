import styles from './styles';
import {SafeAreaView, Image, Text, View, Pressable} from 'react-native';
import React, {useState} from 'react';

import {PostHeader} from '../../../components';
import PostComponent from '../../../components/postComponents';
import {data} from './constant';
import {FlatList} from 'react-native';
import {colors, images} from '../../../utils';
import {BottomSheet} from '../../../common';

const PostPhotos = () => {
  const toggleModal = () => setVisibility(!visiblity);
  const [visiblity, setVisibility] = useState(false);
  const selectcategory = () => setVisibility(!visiblity);

  const renderItem = ({item}) => {
    return (
      <Pressable onPress={toggleModal} style={styles.post}>
        <View style={styles.postView}>
          <Image style={styles.imageview} source={item.image} />
        </View>
        <Text style={styles.itemtext}>{item.jobitem}</Text>
      </Pressable>
    );
  };
  return (
    <SafeAreaView style={styles.pageView}>
      <PostHeader bordercolor={colors.border} textcolor={colors.gray3} />

      <Text style={styles.text}>What do you want to post with us?</Text>
      <Image style={styles.camp} source={images.camp} />

      <BottomSheet
        heading="Job Category"
        visiblity={visiblity}
        setVisibility={toggleModal}
        children={
          <View>
            <Pressable onPress={selectcategory} style={styles.row}>
              <View style={styles.categoryview}>
                <Image style={styles.imageView} source={images.work} />
                <Text style={styles.categryText}>Job Requests</Text>
              </View>
              <View style={styles.categoryview}>
                <Image style={styles.imageView} source={images.sofa} />
                <Text style={styles.categryText}>Rental Requests</Text>
              </View>
            </Pressable>
            <View style={styles.row}>
              <View style={styles.categoryview}>
                <Image style={styles.imageView} source={images.bag} />
                <Text style={styles.categryText}>Purchase Requests</Text>
              </View>
            </View>
          </View>
        }
      />

      <BottomSheet
        heading="Job Request Categories"
        visiblity={visiblity}
        setVisibility={selectcategory}
        children={
          <View style={styles.categroies}>
            <Text style={styles.sub}>Category 1</Text>
            <Image style={styles.arrowdown} source={images.action} />
          </View>
        }
      />

      <FlatList data={data} renderItem={renderItem} numColumns={3} />
    </SafeAreaView>
  );
};

export default PostPhotos;
