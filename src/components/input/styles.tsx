import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  container: {
    borderColor: colors.borderGray,
    height: 52,
    width: '90%',
    borderRadius: 4,
    padding: 5,
    alignSelf: 'center',
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  input: {
    color: colors.gray3,
    fontSize: 12,
    fontFamily: fonts.regular,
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
    fontFamily: fonts.semiBold,
    textDecorationLine: 'underline',
    paddingRight: 5,
  },
  headerview: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 10,
    paddingTop: 15,
    width: '100%',
  },
  change: {
    fontSize: 12,
    color: colors.black,
    fontFamily: fonts.semiBold,
    textDecorationLine: 'underline',
  },
});
