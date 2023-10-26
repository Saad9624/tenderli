import React from 'react';
import {View, Text, Image} from 'react-native';
import styles from './styles';
import {images} from '../../utils';

const ActiveJobTab = ({image, main, sub, location, date}) => {
  return (
<View style={styles.tabview}>
    <Image style={styles.imageview}source={images.upcircle}></Image>
    <Text style={styles.text}>200+ Active Jobs</Text>
</View>
    );
};

export default ActiveJobTab;