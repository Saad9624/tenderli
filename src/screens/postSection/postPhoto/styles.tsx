import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  text:{
    fontFamily:fonts.semiBold,
    fontSize:16,
    color:colors.black,
    paddingHorizontal:20,
    paddingVertical:20
  },
  camp:{
    height:180,
    width:320,
    resizeMode:'contain',
    alignSelf:'center'
  }
})