import React from 'react';
import {View, Text, Image} from 'react-native';
import styles from './styles';
import {images} from '../../utils';

const ProfileHeader = ({text, bell, centerheading, mainheading}) => {
  return (
    <View>
      <View style={styles.headerview}>
        <View style={styles.arrowBox}>
          <Image style={styles.imageview} source={images.backarrow} />
        </View>
        <Text style={styles.text}>{text}</Text>
        {bell ? (
          <Image style={styles.imageview} source={images.bell} />
        ) : (
          <Image style={styles.imageview} />
        )}
      </View>
      {centerheading &&(
        <Text style={styles.heading}>{mainheading}</Text>)
     
       }
        </View>
    
  );
};

export default ProfileHeader;
