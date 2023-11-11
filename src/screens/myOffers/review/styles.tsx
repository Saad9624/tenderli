import {StyleSheet} from 'react-native';
import {colors} from '../../../utils';

export default StyleSheet.create({
  reviewImage: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
  },
  reviewSection: {
    backgroundColor: colors.blue,
    width: 100,
    height: 100,
    borderRadius: 50,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  breadCrumb: {
    alignSelf: 'center',
  },
});
