import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';
import fontSize from '../../../utils/fontSize';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  upload: {
    fontFamily: fonts.bold,
    fontSize: fontSize.medium,
    color: colors.blue,
    textDecorationLine: 'underline',
    paddingLeft: 20,
  },
  rowView: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 20,
    alignItems: 'center',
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
    lineHeight: 24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  uploadlogoBox: {
    height: 86,
    width: 86,
    borderRadius: 6,
    backgroundColor: colors.box,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  rectangle1: {
    height: 64,
    width: 16,
    backgroundColor: colors.rectangle,
    margin: 5,
  },

  rectangle2: {
    height: 48,
    width: 16,
    backgroundColor: colors.subcategory,
    margin: 5,
  },

  rectangle3: {
    height: 29,
    width: 16,
    backgroundColor: colors.rectangle,
    margin: 5,
  },
  checkview: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  row1: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
  },
  taglineText: {
    color: 'black',
    marginHorizontal: 20,
    lineHeight: 24,
    fontFamily: fonts.light,
    fontSize: fontSize.medium,
    marginVertical: 25,
  },
});
