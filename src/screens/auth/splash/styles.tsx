import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';
import {WIDTH} from '../../../utils/contants';

export default StyleSheet.create({
  splashView: {
    backgroundColor: 'white',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: WIDTH * 0.1,
    color: colors.white,
    fontFamily: fonts.bold,
    marginTop: -75,
  },
  backgroundVideo: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
});
