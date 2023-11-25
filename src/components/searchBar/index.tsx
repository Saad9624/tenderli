import React from 'react';
import {View, Text, Image, Pressable, StatusBar} from 'react-native';
import styles from './styles';
import {images} from '../../utils';
import {navigate} from '../../navigation/navigationService';

const SearchBar = ({mainText, subText, image, showFilter, showEdit}) => {
  return (
    <Pressable onPress={navigate('Filter')} style={styles.searchView}>
      <StatusBar barStyle={'dark-content'} />
      <View style={styles.searchBar}>
        <View>
          {mainText && <Text style={styles.maintext}>{mainText}</Text>}
          {subText && <Text style={styles.subtext}>{subText}</Text>}
        </View>

        <Image style={styles.searchimage} source={image}></Image>
      </View>
      {showFilter ? (
        <Pressable onPress={navigate('Filteration')} style={styles.filterBtn}>
          <Image style={styles.filterImage} source={images.filter}></Image>
        </Pressable>
      ) : showEdit ? (
        // <Pressable style={styles.filterBtn}>
        <Image
          style={[styles.filterImage, {marginLeft: 10}]}
          source={images.penSquare}></Image>
      ) : (
        // </Pressable>
        <Pressable
          onPress={navigate('MainChat')}
          style={{flex: 0.4, alignItems: 'flex-end'}}>
          <Image
            style={styles.messagecicle}
            source={images.messagecircle}></Image>
        </Pressable>
      )}
    </Pressable>
  );
};

export default SearchBar;
