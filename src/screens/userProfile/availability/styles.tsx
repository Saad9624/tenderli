import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  details: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.gray3,
    lineHeight: 20,
    paddingHorizontal: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    alignItems:'center',
    marginBottom:40
  },
  time: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.gray3,
  },
  timetab: {
    height: 52,
    width: 158,
    borderColor: colors.category,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 60,
  },

  edit: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.blue,
    paddingLeft: 5,
  },
  rowview: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  editimage: {
    height: 18,
    width: 18,
    resizeMode: 'contain',
  },
  calenderbox:{
    height:340,
    width:340,
    borderColor:colors.border,
    borderWidth:1,
    borderRadius:10,
    alignSelf:'center',
    paddingHorizontal:20,
    paddingVertical:20
  },
  calender:{
    height:300,
    width:320,
    resizeMode:'contain',
    alignSelf:'center'
  }
});
