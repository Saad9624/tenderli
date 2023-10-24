import React from 'react';
import {View, Text, Image} from 'react-native';
import styles from './styles';
import {images} from '../../utils';

const AuthHeader = ({heading,mainHeading,subtext}) => {
  return (
    <View style={{paddingBottom:20}}>
    <View style={styles.container}>
      <Image style={styles.imageView} source={images.tLogo} />
      <View style={styles.signintab}>
        <Text style={styles.text}>{heading}</Text>
      </View>
    </View>
 <Text style={styles.headingText}>{mainHeading}</Text>
 <Text style={styles.subtext}>{subtext}</Text>

 </View>
  );
};

export default AuthHeader;
