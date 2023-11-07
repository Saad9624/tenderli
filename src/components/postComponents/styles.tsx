import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  postView: {
    height: 67,
    width: 67,
    borderColor: colors.box,
    borderWidth: 1,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    position:'absolute',
    bottom:0
  },
  imageview: {
    height: 28,
    width: 28,
    resizeMode: 'contain',
  },
  text: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.black,
  },
  post: {
    paddingHorizontal: 20,
    position: 'absolute',
    bottom: 20,
  },
});
