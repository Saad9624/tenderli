import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';
import {HEIGHT} from '../../utils/contants';
import fontSize from '../../utils/fontSize';

export default StyleSheet.create({
  card: {
    height: HEIGHT * 0.39,
    width: '100%',
    alignSelf: 'center',
    borderRadius: 15,
    backgroundColor: '#f5f5f5',
  },
  hiringText: {
    fontFamily: fonts.semiBold,
    fontSize: 15,
    color: colors.darkgrey,
    paddingTop: 10,
  },
  detail: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.lightgrey,
    flex: 5,
    marginTop: 2,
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
  price: {
    color: colors.blue,
    fontFamily: fonts.extraBold,
    fontSize: fontSize.large,
  },
  heart: {
    width: 25,
    height: 25,
    alignSelf: 'flex-end',
    margin: 20,
    resizeMode: 'contain',
  },
  itemUserImage: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
    borderRadius: 25,
    marginRight: 10,
  },
  itemUser: {
    color: 'black',
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
  },
  itemLocation: {
    color: colors.blue,
    textDecorationLine: 'underline',
    marginTop: 3,
    fontFamily: fonts.medium,
  },
  itemUserPostion: {},
  itemUserContainer: {
    position: 'absolute',
    bottom: 50,
    left: 20,
    alignItems: 'center',
    flexDirection: 'row',
  },
  rating: {
    alignSelf: 'flex-start',
    marginTop: 5,
  },
  rate: {
    fontFamily: fonts.regular,
    color: 'black',
    fontSize: fontSize.mini,
    marginTop: 3,
    marginLeft: 5,
  },
});
