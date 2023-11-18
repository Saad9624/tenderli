import {View, ImageBackground, Image, Pressable} from 'react-native';
import React from 'react';
import styles from './styles';
import {images} from '../../utils';
import {useNavigation} from '@react-navigation/native';

const ImageHeader = () => {
  const navigation = useNavigation();
  const GoBack = () => navigation.goBack();
  return (
    <ImageBackground style={styles.imageHeader}>
      <View style={styles.actionHeader}>
        <Pressable onPress={GoBack}>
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
