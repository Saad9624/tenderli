import React from 'react';
import {View, Text, Image, Pressable} from 'react-native';
import styles from './styles';
import {images} from '../../utils';

const SearchBar = ({mainText, subText, image}) => {
  return (
    <View style={styles.searchView}>
      <View style={styles.searchBar}>
        <View>
          <Text style={styles.maintext}>{mainText}</Text>
          <Text style={styles.subtext}>{subText}</Text>
        </View>

        <Image style={styles.searchimage} source={image}></Image>
      </View>

      <Pressable style={{flex: 0.4, alignItems: 'flex-end'}}>
        <Image
          style={styles.messagecicle}
          source={images.messagecircle}></Image>
      </Pressable>
    </View>
  );
};

export default SearchBar;
