import React from 'react';
import {View, Text, Image, Pressable} from 'react-native';
import images from '../../utils/images';
import styles from './styles';
import {useNavigation} from '@react-navigation/native';

const DocumentHeader = ({heading, image, imagepas, style}) => {
  const navigation = useNavigation();

  const handleBack = () => navigation.goBack();
  return (
    <View style={[styles.container, style]}>
      <Pressable onPress={handleBack}>
        <Image style={styles.imageView} source={image} />
      </Pressable>
      <Text style={styles.mainheading}>{heading}</Text>
      {imagepas ? (
        <Image style={styles.picture} source={images.bag} />
      ) : (
        <Image style={styles.picture} />
      )}
    </View>
  );
};
export default DocumentHeader;
