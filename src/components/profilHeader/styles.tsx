import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';
import fontSize from '../../utils/fontSize';

export default StyleSheet.create({
  headerview: {
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 20,
    borderBottomColor: '#DCDCDC',
    paddingBottom: 20,
  },
  text: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
    color: colors.black,
  },
  imageview: {
    height: 20,
    width: 20,
    resizeMode: 'contain',
    tintColor: colors.black,
  },
  close: {
    height: 15,
    width: 15,
    resizeMode: 'contain',
    tintColor: colors.black,
  },
  arrowBox: {
    height: 42,
    width: 42,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,

    elevation: 3,
    backgroundColor: colors.white,
  },
  heading: {
    fontFamily: fonts.extraBold,
    fontSize: 20,
    color: colors.black,
    paddingHorizontal: 20,
    marginTop: 20,
    lineHeight: 28,
  },

  subheading: {
    fontFamily: fonts.semiBold,
    fontSize: 15,
    color: colors.gray1,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  videoBtn: {
    backgroundColor: colors.blue,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  saveBtn: {
    backgroundColor: colors.blue,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 5,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  saveAndExit: {
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderColor: '#ECECEC',
    borderWidth: 1,
  },
  videImage: {
    height: 15,
    width: 15,
    resizeMode: 'contain',
    marginRight: 5,
  },
  videText: {
    color: 'white',
    fontFamily: fonts.medium,
    fontSize: fontSize.mini,
  },
  saveText: {
    color: 'white',
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
  },
  saveAndExitText: {
    color: 'black',
    fontFamily: fonts.semiBold,
    fontSize: fontSize.mini,
  },
  usd: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.black,
    textDecorationLine: 'underline',
  },
  edit: {
    fontFamily: fonts.medium,
    fontSize: fontSize.large,
    color: colors.black,
    textDecorationLine: 'underline',
    textAlign: 'right',
  },
});
