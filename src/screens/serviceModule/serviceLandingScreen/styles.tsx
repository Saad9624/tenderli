import {StyleSheet} from 'react-native';
import {colors} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    // backgroundColor: 'red',
    flex: 1,
  },
  tabView: {
    flexDirection: 'row',
    alignSelf: 'center',
    paddingTop: 10,
  },
  separator:{
    backgroundColor:colors.border,
    width:'90%',
    height:1,
    alignSelf:'center',
    marginVertical:10,
    marginBottom:16
  },
  loadingView:{
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    flex:1,
  }
});
