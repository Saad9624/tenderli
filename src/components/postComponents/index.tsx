import React from 'react';
import {View, Text, Image} from 'react-native';
import styles from './styles';

const PostComponent = ({text,image}) => {
  return (
    <View style={styles.post}>
      <View style={styles.postView}>
        <Image style={styles.imageview} source={image} />
      </View>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
};

export default PostComponent;
