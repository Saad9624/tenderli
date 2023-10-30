import React from 'react';
import {View, Text, Image} from 'react-native';
import styles from './styles';
import {colors, images} from '../../utils';

const PostHeader = ({backgroundColor,bordercolor,textcolor}) => {
  return (
    <View style={styles.headerview}>
      <View style={styles.row}>
        <Image style={styles.close} source={images.close} />
        <Image style={styles.postuser} source={images.postuserimage} />
      </View>
      <View style={[styles.tabview,{
        backgroundColor:backgroundColor,
        borderColor:bordercolor

      }]}>
        <Text style={[styles.post,{
          color:textcolor
        }]}>Post</Text>
      </View>
    </View>
  );
};

export default PostHeader;
