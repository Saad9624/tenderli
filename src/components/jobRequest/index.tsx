import React from 'react';
import {View, Text, Image} from 'react-native';
import styles from './styles';
import {images} from '../../utils';

const JobRequest = ({mainText, subText,}) => {
  return (
    <View style={styles.jobrequestView}>
        <View style={{flexDirection:'column',alignItems:'center'}}>
      <Text style={styles.jobrequesttext}>{mainText}</Text>
      <Text style={styles.subtext}>{subText}</Text>
      </View>
      <View style={styles.categoryView}>
        <Text style={styles.categorytext}>Choose Category</Text>
        <Image style={styles.arrowimage} source={images.DownArrowkey}></Image>
      </View>
    </View>
  );
};

export default JobRequest;
