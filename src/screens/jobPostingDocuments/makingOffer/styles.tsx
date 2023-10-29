import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 2,
    borderBottomColor: colors.jobrequest,
  },
  box: {
    height: 90,
    width: 130,
    backgroundColor: colors.box,
    borderRadius: 10,
    margin: 20,
  },
  column: {
    flexDirection: 'column',
    paddingTop: 20,
    width: '50%',
  },
  offer: {
    fontFamily: fonts.regular,
    fontSize: 11,
    color: colors.lightgrey,
  },
  jobtitle: {
    fontFamily: fonts.bold,
    fontSize: 15,
    color: colors.black,
  },
  deadline: {
    fontFamily: fonts.regular,
    fontSize: 11,
    color: colors.black,
    paddingRight: 5,
  },
  dateView: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 20,
  },
  submit: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
    color: colors.black,
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  date: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.lightgrey,
    paddingHorizontal: 20,
  },
  bidview: {
    flexDirection: 'row',
    paddingVertical:20,
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomWidth: 2,
    borderBottomColor: colors.jobrequest,
    
  },
  dollarview: {
    height: 50,
    width: 130,
    borderColor: colors.jobrequest,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    justifyContent: 'center',
    marginBottom: 20,
  },
  bid: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
    color: colors.black,
    paddingVertical: 20,
  },
  dollar: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.lightBlack,
  },
  service:{
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.gray1,
    width:'70%',
    height:70

  },
  fees:{
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.blue,
    height:70
  },
  secureview:{
    paddingHorizontal:20,
    borderBottomWidth: 2,
    borderBottomColor: colors.jobrequest,
  },



  byclick:{
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.gray,
    marginBottom: 20,

  },
  rowview:{
    flexDirection:'row',
    width:'100%',
    justifyContent:'space-between',
    alignItems:'center',
    

  },
  offerButton:{
    height:50,
    width:160,
    backgroundColor:colors.blue,
    borderRadius:8,
    justifyContent:'center',
    alignItems:'center',
  },
  offertext:{
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.white,
  }
});
