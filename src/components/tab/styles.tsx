import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  tabView: {
    height:48,
    width:150,
    borderColor:colors.blue,
    borderRadius:22,
    borderWidth:1,
    flexDirection:'row',
    justifyContent:'center',
    alignItems:'center',
    margin:8,


    
  },
  tabtext: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.blue,
    margin:8
  },
  tabImage: {
    height: 18,
    width: 18,
    resizeMode: 'contain',
  },
});
