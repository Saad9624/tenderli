import {View, ImageBackground, Image, Pressable} from 'react-native';
import React from 'react';
import styles from './styles';
import {images} from '../../utils';

const ImageHeader = () => {
  return (
    <ImageBackground style={styles.imageHeader}>
      <View style={styles.actionHeader}>
        <Pressable>
          <Image style={styles.actionBtn} source={images.backBtn} />
        </Pressable>
        <Pressable>
          <Image style={styles.actionBtn} source={images.shareBtn} />
        </Pressable>
      </View>
    </ImageBackground>
  );
};

export default ImageHeader;
