import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';
import fontSize from '../../utils/fontSize';
import {WIDTH} from '../../utils/contants';

export default StyleSheet.create({
  desc: {
    lineHeight: 24,
    fontFamily: fonts.regular,
    fontSize: fontSize.medium,
    color: '#717171',
  },
  rowJustified: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    marginVertical: 10,
  },
  simpleRow: {
    flexDirection: 'row',
    marginVertical: 5,
    marginBottom: 20,
  },
  collapseBtn: {
    flex: 1,
    backgroundColor: colors.blue,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  collapseText: {
    fontFamily: fonts.bold,
    paddingVertical: 8,
    color: 'white',
  },
  askBtn: {
    flex: 2,
    backgroundColor: '#1C1C1C',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  tabContainer: {
    paddingHorizontal: 20,
  },
  readMore: {
    fontFamily: fonts.semiBold,
    textDecorationLine: 'underline',
    fontSize: fontSize.medium,
    color: colors.blue,
  },
  askText: {
    fontFamily: fonts.bold,
    paddingVertical: 8,
    color: 'white',
  },
  deadLine: {
    borderColor: '#DCDCDC',
    borderBottomWidth: 1,
    borderTopWidth: 1,
    paddingVertical: 15,
  },
  h1: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.large,
    color: 'black',
  },
  h2: {
    fontFamily: fonts.light,
    fontSize: fontSize.small,
    color: '#717171',
    marginTop: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
  },
  ratingstar: {
    height: 17,
    width: 17,
    resizeMode: 'contain',
  },
  ratingText: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.large,
    color: colors.black,
    paddingLeft: 10,
  },
  reviewDetail: {
    width: WIDTH * 0.6,
    borderColor: '#DCDCDC',
    borderWidth: 1,
    borderRadius: 20,
    padding: 10,
    marginRight: 15,
  },
  imageView: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
    borderRadius: 25,
    marginRight: 10,
  },
  showMore: {
    fontFamily: fonts.semiBold,
    color: 'black',
    textDecorationLine: 'underline',
    fontSize: fontSize.small,
  },
  showMoreBtn: {
    transform: [{rotate: '270deg'}],
    width: 10,
    height: 10,
    resizeMode: 'contain',
    marginTop: 6,
    marginStart: 5,
  },
  name: {
    color: 'black',
    fontFamily: fonts.medium,
    fontSize: fontSize.small,
  },
  date: {
    color: '#828282',
    fontFamily: fonts.medium,
    fontSize: fontSize.mini,
    marginTop: 3,
  },
  detail: {
    marginVertical: 5,
    color: '#717171',
    fontFamily: fonts.regular,
    fontSize: fontSize.small,
    lineHeight: 24,
  },
  logo: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
    marginLeft: 5,
  },
  btn: {
    width: '100%',
    marginVertical: 30,
    borderColor: colors.blue,
  },
  language: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
    marginTop: 7,
    marginRight: 10,
    tintColor: 'black',
  },
  translated: {
    fontFamily: fonts.light,
    fontSize: fontSize.small,
    color: 'black',
    lineHeight: 24,
  },
  originalContent: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.small,
    color: 'black',
    textDecorationLine: 'underline',
  },
});
