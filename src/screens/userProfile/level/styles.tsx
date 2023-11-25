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
    width: '90%',
    height: 8,
    backgroundColor: colors.category,
    borderRadius: 60,
    marginTop: 30,
  },
  level: {
    borderColor: colors.blue,
    borderWidth: 1,
    width: 98,
    height: 8,
    backgroundColor: colors.blue,
    borderRadius: 60,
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
    position: 'absolute',
    left: '32%',
    top: 2,
    zIndex: 111,
  },

  row: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 40,
    alignSelf: 'center',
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
    width: '80%',
  },
  orderview: {
    width: '100%',
    flexDirection: 'column',
    paddingVertical: 15,
    alignSelf: 'center',
    paddingHorizontal: 20,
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
  },
  levelText: {
    fontFamily: fonts.semiBold,
    fontSize: 10,
    color: colors.black,
    textAlign: 'right',
    paddingRight: 20,
  },
});
