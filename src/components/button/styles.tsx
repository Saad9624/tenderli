import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  buttonView: {
    height: 52,
    width: '90%',
    borderColor: colors.black,
    borderWidth: 1,
    borderRadius: 5,
    alignSelf: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    margin: 8,
  },
  imageView: {
    height: 24,
    width: 24,
    resizeMode: 'contain',
  },
  text: {
    color: colors.black,
    fontSize: 13,
    fontFamily: fonts.semiBold,
    margin: 10,
  },
});
