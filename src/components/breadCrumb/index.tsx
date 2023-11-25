import React from 'react';
import {View, Text, Image} from 'react-native';
import styles from './styles';
import {colors, images} from '../../utils';
import fontSize from '../../utils/fontSize';

const BreadCrum = ({
  heading,
  addmore,
  style,
  h2,
  headLine,
  h3,
  headLineColor,
  h1,
}) => {
  return (
    <View style={[styles.headingView, style]}>
      <Text
        style={[
          styles.headingText,
          {
            fontSize: h1
              ? fontSize.xlarge
              : h2
              ? fontSize.medium
              : h3
              ? fontSize.small
              : fontSize.large,
          },
        ]}>
        {heading}
        {headLine && (
          <Text
            style={[
              styles.headLine,
              {
                color: headLineColor ? headLineColor : colors.blue,
              },
            ]}>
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
