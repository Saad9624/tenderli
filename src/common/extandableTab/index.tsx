import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {colors, fonts, images} from '../../utils';
import fontSize from '../../utils/fontSize';

const ExtandableTab = ({heading}) => {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Image source={images.lifebuoy} style={styles.extandTab} />
        <Text style={styles.texst}>{heading}</Text>
      </View>
      <Pressable>
        <Image source={images.downArrow} style={styles.down} />
      </Pressable>
    </View>
  );
};

export default ExtandableTab;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginVertical: 15,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  extandTab: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
    marginRight: 10,
  },
  texst: {
    color: colors.blue,
    fontFamily: fonts.bold,
    fontSize: fontSize.medium,
  },
  down: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
});
