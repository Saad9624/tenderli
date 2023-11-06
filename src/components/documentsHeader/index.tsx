import React from 'react';
import {View, Text, Image} from 'react-native';
import images from '../../utils/images';
import styles from './styles';

const DocumentHeader = ({heading, image, imagepas, style}) => {
  return (
    <View style={[styles.container, style]}>
      <Image style={styles.imageView} source={image} />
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
