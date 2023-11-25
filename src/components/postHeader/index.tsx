import React from 'react';
import {View, Text, Image, Pressable} from 'react-native';
import styles from './styles';
import {images} from '../../utils';
import {goBack} from '../../navigation/navigationService';

const PostHeader = ({backgroundColor, bordercolor, textcolor}) => {
  return (
    <View style={styles.headerview}>
      <Pressable onPress={goBack} style={styles.row}>
        <Image style={styles.close} source={images.close} />
        <Image style={styles.postuser} source={images.postuserimage} />
      </Pressable>

      <View
        style={[
          styles.tabview,
          {
            backgroundColor: backgroundColor,
            borderColor: bordercolor,
          },
        ]}>
        <Text
          style={[
            styles.post,
            {
              color: textcolor,
            },
          ]}>
          Post
        </Text>
      </View>
    </View>
  );
};

export default PostHeader;
