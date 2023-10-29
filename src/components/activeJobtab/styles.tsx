import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  tabview: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
    height: 90,
    borderRadius: 20,
    position: 'absolute',
    bottom: 0,
    marginTop: 23,
  },
  imageview: {
    height: 24,
    width: 24,
    resizeMode: 'contain',
  },
  text: {
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.black,
  },
});
