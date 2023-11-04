import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  levelView: {
    borderColor: colors.category,
    borderWidth: 2,
    width: 270,
    height: 8,
    backgroundColor: colors.category,
    marginTop: 30,
  },
  level: {
    borderColor: colors.blue,
    borderWidth: 2,
    width: 98,
    height: 8,
    backgroundColor: colors.blue,
  },
  badge: {
    height: 50,
    width: 50,
    resizeMode: 'contain',
  },
  flag: {
    height: 33,
    width: 33,
    resizeMode: 'contain',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    flex: 1,
  },
  order: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.black,
  },
  details: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.gray3,
    lineHeight: 22,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor:'yellow',
  },
  orderview: {
    flexDirection: 'column',
    borderTopColor: colors.subcategory,
    borderTopWidth: 1,
    marginTop: 20,
    paddingVertical: 15,
    alignSelf: 'center',
    flex: 1,
    backgroundColor:'pink'
  },
  number: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.blue,
  },
  rowview: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
});
