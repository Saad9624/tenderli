import React from 'react';
import {View, Text, Image, Pressable} from 'react-native';
import styles from './styles';
import {images} from '../../utils';
import {useNavigation} from '@react-navigation/native';

const AuthHeader = ({heading, mainHeading, subtext, route}) => {
  const navigation = useNavigation();
  const handleLogin = () =>
    route ? navigation.navigate(route) : navigation.goBack();

  return (
    <View style={{paddingVertical: 20}}>
      <View style={styles.container}>
        <Image style={styles.imageView} source={images.tLogo} />
        <Pressable onPress={handleLogin} style={styles.signintab}>
          <Text style={styles.text}>{heading}</Text>
        </Pressable>
      </View>
      <Text style={styles.headingText}>{mainHeading}</Text>
      <Text style={styles.subtext}>{subtext}</Text>
    </View>
  );
};

export default AuthHeader;
