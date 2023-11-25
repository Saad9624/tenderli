import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';
import fontSize from '../../../utils/fontSize';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  offerView: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    width: 320,
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,

    elevation: 8,
    alignSelf: 'center',
    backgroundColor: colors.white,
    marginTop: 30,
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  monthly: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.black,
    paddingVertical: 20,
  },
  priority: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
    color: colors.premierGray,
    borderBottomColor: colors.premierGray,
    width: 262,
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    textAlign: 'center',
    paddingTop: 15,
    paddingBottom: 15,
  },

  crown: {
    height: 62,
    width: 62,
    resizeMode: 'contain',
  },
  charges: {
    fontFamily: fonts.bold,
    fontSize: 22,
    color: colors.blue,
  },
  btun: {
    marginTop: 30,
    backgroundColor: 'black',
    width: 130,
    height: 40,
  },
  tabView: {
    marginHorizontal: 20,
    height: 44,
    flexDirection: 'row',
    borderColor: '#ECECEC',
    borderWidth: 1,
    marginTop: 10,
    borderRadius: 5,
    overflow: 'hidden',
  },
  tab1: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  tabText: {
    fontFamily: fonts.semiBold,
    color: '#828282',
    fontSize: fontSize.small,
  },
});
