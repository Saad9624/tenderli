import React from 'react';
import {View, Text, Image} from 'react-native';
import styles from './styles';
import {images} from '../../utils';
import fontSize from '../../utils/fontSize';

const BreadCrum = ({heading, addmore, style, h2}) => {
  return (
    <View style={[styles.headingView, style]}>
      <Text
        style={[
          styles.headingText,
          {
            fontSize: h2 ? fontSize.medium : fontSize.large,
          },
        ]}>
        {heading}
      </Text>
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
