import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';
import fontSize from '../../utils/fontSize';

export default StyleSheet.create({
  container: {
    borderColor: colors.borderGray,
    width: '90%',
    borderRadius: 8,
    alignSelf: 'center',
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
  },
  input: {
    color: colors.gray3,
    fontSize: fontSize.small,
    fontFamily: fonts.medium,
    width: '80%',
  },
  tabHeader: {
    fontSize: 14,
    color: colors.lightBlack,
    fontFamily: fonts.semiBold,
  },

  imageView: {
    height: 18,
    width: 18,
    resizeMode: 'contain',
  },
  textin: {
    fontSize: 12,
    color: colors.blue,
    fontFamily: fonts.medium,
    textDecorationLine: 'underline',
    paddingRight: 5,
  },
  headerview: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 15,
    paddingTop: 15,
    width: '100%',
  },
  change: {
    fontSize: 12,
    color: colors.black,
    fontFamily: fonts.medium,
    textDecorationLine: 'underline',
  },
  helpcircleimage: {
    height: 18,
    width: 18,
    resizeMode: 'contain',
    tintColor: colors.blue,
    marginLeft: 5,
  },
  register: {
    color: colors.gray3,
    fontSize: 12,
    fontFamily: fonts.regular,
  },
});
