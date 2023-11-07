import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';
import {HEIGHT} from '../../utils/contants';
import fontSize from '../../utils/fontSize';

export default StyleSheet.create({
  card: {
    height: HEIGHT * 0.15,
    width: '100%',
    alignSelf: 'center',
    borderRadius: 5,
    marginVertical: 15,
    overflow: 'hidden',
  },
  hiringText: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
    color: colors.darkgrey,
    textDecorationLine: 'underline',
  },
  role: {
    fontFamily: fonts.extraBold,
    fontSize: fontSize.mini,
    color: '#828282',
    marginTop: 5,
  },
  detail: {
    fontFamily: fonts.light,
    fontSize: 12,
    color: colors.black,
    marginVertical: 3,
    lineHeight: 20,
  },
  locationText: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.blue,
    textDecorationLine: 'underline',
  },
  date: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.lightBlack,
    textDecorationLine: 'underline',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
    alignItems: 'flex-end',
  },
  language: {
    height: 12,
    width: 12,
    resizeMode: 'contain',
  },
  translation: {
    fontFamily: fonts.semiBold,
    fontSize: 8,
    color: colors.gray,
    textDecorationLine: 'underline',
  },
  itemContainer: {
    marginHorizontal: 20,
    marginVertical: 10,
    zIndex: -1,
    backgroundColor: 'white',
    borderColor: '#ECECEC',
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  reviewBtn: {
    backgroundColor: '#333333',
    borderRadius: 20,
  },
  reviewText: {
    color: 'white',
    fontFamily: fonts.bold,
    fontSize: 12,
    paddingVertical: 7,
    paddingHorizontal: 15,
  },
});
