import React from 'react';
import {View, Text, Image} from 'react-native';
import styles from './styles';
import { images } from '../../utils';

const PostComponent = ({text,image}) => {
  return (



    <View style={styles.post}>
      <View style={styles.postView}>
        <Image style={styles.imageview} source={images.Frame} />
      </View>
      <Text style={styles.text}>giugi;</Text>
    </View>
  );
};

export default PostComponent;
