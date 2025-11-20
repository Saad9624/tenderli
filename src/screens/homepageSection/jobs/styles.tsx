import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  tabView: {
    flexDirection: 'row',
    alignSelf: 'center',
    paddingTop: 10,
  },
  noJobsView:{
    flex:1,
    alignItems:'center',
    justifyContent:'center'
  },
  noJobs:{
    fontFamily:fonts.regular,
    fontSize:18,
    marginTop:-15
  }
});
