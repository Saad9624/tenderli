import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';
import fontSize from '../../utils/fontSize';

export default StyleSheet.create({
  container: {
    borderColor: colors.category,
    height: 110,
    width: '90%',
    borderRadius: 6,
    alignSelf: 'center',
    borderWidth: 1,
    paddingHorizontal: 10,
    alignItems:'center',
  
  },
  input: {
    color: colors.gray3,
    fontSize:fontSize.small,
    fontFamily: fonts.regular,
    width:'95%',
    lineHeight:20

  },
  tabHeader: {
    fontSize: 12,
    color: colors.black,
    fontFamily: fonts.semiBold,
    paddingHorizontal: 20,
    paddingBottom: 10,
    paddingTop: 15,
  },

  imageView: {
    height: 18,
    width: 18,
    resizeMode: 'contain',
  },
  countView:{
    color: colors.gray3,
    fontSize: 12,
    fontFamily: fonts.regular,
    textAlign:'right',
    paddingHorizontal:20,
    paddingTop:5
  }
});
