import React from 'react';
import {View, Text, Image} from 'react-native';
import styles from './styles';
import {images} from '../../utils';

const BreadCrum = ({heading, addmore, style}) => {
  return (
    <View style={[styles.headingView, style]}>
      <Text style={styles.headingText}>{heading}</Text>
      {addmore && (
        <View style={styles.row}>
          <Image style={styles.imageview} source={images.pluscircle} />
          <Text style={styles.add}>Add more</Text>
        </View>
      )}
    </View>
  );
};

export default BreadCrum;
