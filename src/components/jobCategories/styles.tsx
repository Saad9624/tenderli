import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  jobsView: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: '#717171',
  },
  categoryView: {
    paddingVertical: 15,
    marginRight:10,
    alignItems:'center',
    justifyContent:'center',
    paddingHorizontal:10
  },
  loadingView:{
    borderBottomColor: colors.borderBottomColor,
    borderBottomWidth: 2,
    paddingStart: 15,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10
  }
});
