import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  upload: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.blue,
    textDecorationLine: 'underline',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  rowView: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  squarechkimage: {
    height: 24,
    width: 24,
    resizeMode: 'contain',
  },
  text: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.gray3,
    paddingLeft: 5,
    width: '95%',
    lineHeight: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
});
