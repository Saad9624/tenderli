import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  headerview: {
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 20,
  },
  text: {
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.black,
  },
  imageview: {
    height: 21,
    width: 20,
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
  heading:{
    fontFamily: fonts.extraBold,
    fontSize: 24,
    color: colors.black, 
    paddingHorizontal:20,
    paddingVertical:20
  }
});
