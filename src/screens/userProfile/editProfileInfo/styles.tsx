import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  jView: {
    height: 110,
    width: 110,
    backgroundColor: colors.black,
    borderRadius: 55,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 30,
  },
  jtext: {
    fontFamily: fonts.bold,
    fontSize: 28,
    color: colors.white,
  },
  addtext:{
    fontFamily:fonts.light,
    fontSize:12,
    color:colors.black,
    paddingLeft:5
  },
  addtab:{
    height:31,
    width:77,
    borderRadius:50,
    borderColor:colors.box,
    shadowColor: "#000",
shadowOffset: {
	width: 0,
	height: 1,
},
shadowOpacity: 0.22,
shadowRadius: 2.22,

elevation: 3,
justifyContent:'center',
alignItems:'center',
alignSelf:'center',
backgroundColor:colors.white,
flexDirection:'row',
  },
  camera:{
    height:16,
    width:16,
    resizeMode:'contain'
  }
})