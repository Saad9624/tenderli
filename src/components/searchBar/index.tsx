import React from 'react';
import {View, Text, Image, Pressable, StatusBar} from 'react-native';
import styles from './styles';
import {images} from '../../utils';

const SearchBar = ({mainText, subText, image, showFilter, showEdit}) => {
  return (
    <View style={styles.searchView}>
      <StatusBar barStyle={'dark-content'} />
      <View style={styles.searchBar}>
        <View>
          {mainText && <Text style={styles.maintext}>{mainText}</Text>}
          {subText && <Text style={styles.subtext}>{subText}</Text>}
        </View>

        <Image style={styles.searchimage} source={image}></Image>
      </View>
      {showFilter ? (
        <Pressable style={styles.filterBtn}>
          <Image style={styles.filterImage} source={images.filter}></Image>
        </Pressable>
      ) : showEdit ? (
        // <Pressable style={styles.filterBtn}>
        <Image
          style={[styles.filterImage, {marginLeft: 10}]}
          source={images.penSquare}></Image>
      ) : (
        // </Pressable>
        <Pressable style={{flex: 0.4, alignItems: 'flex-end'}}>
          <Image
            style={styles.messagecicle}
            source={images.messagecircle}></Image>
        </Pressable>
      )}
    </View>
  );
};

export default SearchBar;
