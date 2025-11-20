import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';
import fontSize from '../../utils/fontSize';

export default StyleSheet.create({
  row: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 15,
 
  },
  imageView: {
    height: 36,
    width: 36,
    resizeMode: 'contain',
    borderRadius: 36/2 ,
    backgroundColor: 'black'
  },
  name: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.black,
    paddingLeft: 10,
  },
  date: {
    fontFamily: fonts.light,
    fontSize: 11,
    color: colors.gray3,
    paddingLeft: 10,
    lineHeight: 24,
  },
  detail: {
    fontFamily: fonts.regular,
    fontSize: fontSize.medium,
    color: colors.lightgrey,
    paddingHorizontal: 20,
    paddingVertical: 10,
    lineHeight: 24,
  },
  languageimage: {
    height: 20,
    width: 20,
    resizeMode: 'contain',
  },
  translation: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.gray,
    paddingLeft: 5,
    textDecorationLine: 'underline',
  },

  langview: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  container:{
    borderBottomColor: colors.borderGray,
    borderBottomWidth: 1,
  }
});
