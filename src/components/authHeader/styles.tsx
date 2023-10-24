import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    justifyContent:'space-between',
    paddingVertical:20
  },
  text: {
    color: colors.blue,
    fontSize: 14,
    fontFamily: fonts.bold,
  },

  imageView: {
    resizeMode: 'contain',
    height: 77,
    width: 77,
  },
  signintab: {
    height: 39,
    width:83,
    borderColor: colors.blue,
    borderWidth: 1,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headingText:{
    color: colors.black,
    fontSize: 24,
    fontFamily: fonts.extraBold, 
    paddingHorizontal:20,
    paddingBottom:10
  },
  subtext:{
    color: colors.lightBlack,
    fontSize: 13,
    fontFamily: fonts.medium, 
    paddingHorizontal:20,
    lineHeight:22
  }
});
