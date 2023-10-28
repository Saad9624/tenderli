import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  ratingstar: {
    height: 20,
    width: 20,
    resizeMode: 'contain',
  },
  ratingText: {
    fontFamily: fonts.bold,
    fontSize: 20,
    color: colors.black,
    paddingLeft: 5,
  },
});
