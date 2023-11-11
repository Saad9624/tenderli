import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';
import fontSize from '../../utils/fontSize';

export default StyleSheet.create({
  buttonView: {
    height: 50,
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
    fontSize: fontSize.medium,
    fontFamily: fonts.bold,
    margin: 10,
  },
});
