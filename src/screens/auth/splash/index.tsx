import React, {useEffect} from 'react';
import {View, Text, Image, StatusBar} from 'react-native';
import {HEIGHT, WIDTH} from '../../../utils/contants';
import styles from './styles';
import {images} from '../../../utils';

const Splash = ({navigation}) => {
  useEffect(() => {
    setTimeout(() => {
      navigation.navigate('OnBoarding');
    }, 2000);
  }, []);
  return (
    <View style={styles.splashView}>
      <StatusBar backgroundColor={'white'} barStyle={'dark-content'} />
      <Image
        style={{
          width: WIDTH * 0.3,
          height: HEIGHT * 0.2,
          resizeMode: 'contain',
        }}
        source={images.mainLogo}
      />
    </View>
  );
};

export default Splash;
