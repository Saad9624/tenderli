import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';
import {HEIGHT, WIDTH} from '../../utils/contants';
import fontSize from '../../utils/fontSize';

export default StyleSheet.create({
  card: {
    width: '33%',
    alignSelf: 'center',
    borderRadius: 5,
    backgroundColor: '#f5f5f5',
    marginRight: 12,
    height: '100%',
    marginStart: 10,
  },
  hiringText: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
    color: colors.darkgrey,
    textDecorationLine: 'underline',
    marginTop: 5,
  },
  role: {
    fontFamily: fonts.extraBold,
    fontSize: fontSize.mini,
    color: '#828282',
  },
  detail: {
    fontFamily: fonts.light,
    fontSize: fontSize.mini,
    color: colors.black,
    marginVertical: 3,
    lineHeight: 20,
  },
  locationText: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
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
    backgroundColor: 'white',
    borderRadius: 10,
    marginVertical: 15,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
    elevation: 1,
    paddingVertical: 10,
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
  priceView: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  price: {
    color: colors.blue,
    fontFamily: fonts.bold,
    fontSize: fontSize.mini,
    marginRight: 2,
  },
  perMonth: {
    color: '#717171',
    fontFamily: fonts.light,
    fontSize: fontSize.mini,
  },
  rating: {
    marginRight: 5,
  },
});
