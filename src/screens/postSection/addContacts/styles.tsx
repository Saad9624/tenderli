import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  searchbar:{
    height:59,
    width:'90%',
    borderColor:colors.jobrequest,
    borderRadius:28,
    alignSelf:'center',
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    
    elevation: 5,
    backgroundColor:colors.white,
flexDirection:'row',
alignItems:'center',
paddingHorizontal:20,
marginTop:10
    
  },
  searchimage:{
    height:15,
    width:15,
    resizeMode:'contain'
  },
  search:{
    fontFamily:fonts.regular,
    fontSize:14,
    color:colors.darkgrey,
    margin:10
  },
  row:{
    flexDirection:'row',
    height:60,
    width:'100%',
    borderColor:colors.category,
    borderWidth:1,
    margin:20,
    alignSelf:'center'
    
  }
})