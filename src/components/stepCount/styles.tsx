import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';


export default StyleSheet.create({
  stepCountView: {
    flexDirection: 'row',
    flex: 1,
    marginRight:5,
    alignSelf:'center',
  
  },
  circle: {
    height: 31,
    width: 31,
    backgroundColor: colors.border,
    borderRadius:15,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  numbers: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.gray3,
  },
  line: {
    backgroundColor: colors.border,
    height: 1,
    width:20,
    

    
    
  },
  text:{
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.black,
    paddingVertical:10
  }
});