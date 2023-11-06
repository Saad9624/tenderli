import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';
import fontSize from '../../../utils/fontSize';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  enternumber: {
    fontFamily: fonts.extraBold,
    fontSize: 20,
    color: colors.black,
    paddingHorizontal: 20,
    marginTop: 20,
  },
  detail: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.gray1,
    paddingHorizontal: 20,
    lineHeight: 17,
    paddingVertical: 10,
  },
  number: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.black,
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  numberView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    borderBottomColor: '#DCDCDC',
    borderBottomWidth: 1,
    paddingBottom: 10,
  },
  dialCode: {
    backgroundColor: '#ECECEC',
    marginRight: 10,
    fontFamily: fonts.semiBold,
    color: 'black',
    fontSize: fontSize.medium,
    paddingHorizontal: 5,
  },
  numberInput: {
    fontFamily: fonts.regular,
    color: 'black',
    fontSize: fontSize.medium,
  },
  nextBtn: {
    backgroundColor: 'black',
    alignSelf: 'flex-end',
    width: 100,
    marginTop: 50,
    marginHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  nextText: {
    color: 'white',
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
});
