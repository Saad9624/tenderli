import React, {useEffect} from 'react';
import {View, Text, Image, StatusBar} from 'react-native';
import {HEIGHT, WIDTH} from '../../../utils/contants';
import styles from './styles';
import {images} from '../../../utils';
import {useSelector} from 'react-redux';
import {Token} from '../../../container/counterSlice';
import Video from 'react-native-video';

const Splash = ({navigation}) => {
  const token = useSelector(Token);

  useEffect(() => {
    setTimeout(() => {
      if (token) navigation.replace('BottomNavigation');
      else navigation.navigate('OnBoarding');
    }, 2000);
  }, []);

  const onBuffer = e => console.log('e', e);
  const videoError = e => console.log('videoError', e);
  // return (
  //   <View>
  //     <Video
  //       source={{uri: 'background'}} // Can be a URL or a local file.
  //       // Store reference
  //       onBuffer={onBuffer} // Callback when remote video is buffering
  //       onError={videoError} // Callback when video cannot be loaded
  //       style={styles.backgroundVideo}
  //     />
  //   </View>
  // );

  const background = require('../../../assets/background.mp4');

  const onEnd = () => {
    setTimeout(() => {
      if (token) navigation.replace('BottomNavigation');
      else navigation.navigate('OnBoarding');
    }, 2000);
  };
  return (
    <View style={styles.splashView}>
      <StatusBar backgroundColor={'white'} barStyle={'dark-content'} />
      <Video
        source={background}
        onEnd={onEnd}
        // Store reference
        onBuffer={onBuffer} // Callback when remote video is buffering
        onError={videoError} // Callback when video cannot be loaded
        style={styles.backgroundVideo}
      />
      {/* <Image
        style={{
          width: WIDTH * 0.3,
          height: HEIGHT * 0.2,
          resizeMode: 'contain',
        }}
        source={images.mainLogo}
      /> */}
    </View>
  );
};

export default Splash;
