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
    paddingHorizontal:15
  },
  input: {
    color: colors.gray,
    fontSize: 13,
    fontFamily: fonts.regular,
  },
  tabHeader: {
    fontSize: 14,
    color: colors.lightBlack,
    fontFamily: fonts.semiBold,
    paddingHorizontal:20,
    paddingBottom:10,
    paddingTop:15
  },

  imageView: {
    height: 18,
    width: 18,
    resizeMode: 'contain',
  },
});
