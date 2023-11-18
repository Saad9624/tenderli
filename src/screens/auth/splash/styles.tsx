import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';
import {WIDTH} from '../../../utils/contants';

export default StyleSheet.create({
  splashView: {
    backgroundColor: colors.blue,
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
});
