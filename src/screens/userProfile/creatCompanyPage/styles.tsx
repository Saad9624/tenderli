import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';
import fontSize from '../../../utils/fontSize';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  upload: {
    fontFamily: fonts.bold,
    fontSize: fontSize.medium,
    color: colors.blue,
    textDecorationLine: 'underline',
    paddingLeft: 20,
  },
  rowView: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 20,
    alignItems: 'center',
  },
  squarechkimage: {
    height: 24,
    width: 24,
    resizeMode: 'contain',
  },
  text: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.gray3,
    paddingLeft: 5,
    width: '95%',
    lineHeight: 24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  uploadlogoBox: {
    height: 86,
    width: 86,
    borderRadius: 6,
    backgroundColor: colors.box,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  rectangle1: {
    height: 64,
    width: 16,
    backgroundColor: colors.rectangle,
    margin: 5,
  },

  rectangle2: {
    height: 48,
    width: 16,
    backgroundColor: colors.subcategory,
    margin: 5,
  },

  rectangle3: {
    height: 29,
    width: 16,
    backgroundColor: colors.rectangle,
    margin: 5,
  },
  checkview: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  row1: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
  },
  taglineText: {
    color: 'black',
    marginHorizontal: 20,
    lineHeight: 24,
    fontFamily: fonts.light,
    fontSize: fontSize.medium,
    marginVertical: 25,
  },
  banner:{
    width:'90%',
    alignSelf:'center',
    height:150,
    borderRadius:10,
    alignItems:'center',
    justifyContent:'center',
    borderColor:colors.borderColor,
    borderWidth:2

  },
  camera:{
    width:20,
    height:20,
    resizeMode:'contain',
  },
  cameraIcon:{
    position:'absolute',
    right:20,
    bottom:20,
    borderColor:colors.blue,
    borderWidth:1,
    padding:5,
    borderRadius:20
  }
});
