import React from 'react';
import {View, Text, Image} from 'react-native';
import styles from './styles';
import {images} from '../../utils';
import fontSize from '../../utils/fontSize';

const BreadCrum = ({heading, addmore, style, h2, headLine, h3}) => {
  return (
    <View style={[styles.headingView, style]}>
      <Text
        style={[
          styles.headingText,
          {
            fontSize: h2
              ? fontSize.medium
              : h3
              ? fontSize.small
              : fontSize.large,
          },
        ]}>
        {heading}
        {headLine && (
          <Text style={styles.headLine}>
            {'\n'}
            {headLine}
          </Text>
        )}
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
