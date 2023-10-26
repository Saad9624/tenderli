import React from 'react';
import {View, Text, Image} from 'react-native';
import styles from './styles';
import {images} from '../../utils';

const HomePageHeader = ({mainText, subText, image}) => {
  return (
    <View style={styles.searchView}>
      <View style={styles.searchBar}>
        <View style={{flexDirection:'column'}}>
          <Text style={styles.maintext}>{mainText}</Text>
          <Text style={styles.subtext}>{subText}</Text>
        

        </View>

        <Image style={styles.searchimage} source={image}></Image>
      </View>
      <Image style={styles.messagecicle} source={images.messagecircle}></Image>
    </View>
  );
};

export default HomePageHeader;
