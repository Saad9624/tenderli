import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {colors, fonts, images} from '../../utils';
import fontSize from '../../utils/fontSize';

const SeeTranslation = () => {
  return (
    <View style={{flexDirection: 'row'}}>
      <Image style={styles.language} source={images.languages} />
      <Text style={styles.translation}> See Translation</Text>
    </View>
  );
};

export default SeeTranslation;

const styles = StyleSheet.create({
  language: {
    height: 12,
    width: 12,
    resizeMode: 'contain',
    marginTop: 2,
  },
  translation: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.mini,
    color: colors.gray,
    textDecorationLine: 'underline',
  },
});
