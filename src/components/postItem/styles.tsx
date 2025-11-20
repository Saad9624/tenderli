import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../utils';
import { HEIGHT } from '../../utils/contants';
import fontSize from '../../utils/fontSize';

export default StyleSheet.create({
  userView: {
    justifyContent: 'space-between',
    flexDirection: 'row',
   
    paddingVertical: 10,
  },
  userimage: {
    height: 40,
    width: 40,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: 'black',
  },
  username: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.darkgrey,
    marginRight: 5,
    textTransform:'capitalize'
  },
  userdesignation: {
    fontFamily: fonts.light,
    fontSize: 12,
    color: colors.black,
    marginTop: 2,
  },
  ceetext: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.blue,
    textDecorationLine: 'underline',
  },
  conectimage: {
    height: 16,
    width: 16,
    resizeMode: 'contain',
    marginRight: 5,
  },
  conecttext: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.blue,
    textTransform: 'capitalize'
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  levelview: {
    width: 53,
    borderWidth: 1,
    borderColor: colors.yellow,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  level: {
    fontFamily: fonts.bold,
    fontSize: 8,
    color: colors.yellow,
    paddingVertical: 1,
  },
  description: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.black,
    lineHeight: 22,
    marginVertical: 5,
  },
  languagetext: {
    fontFamily: fonts.semiBold,
    fontSize: 8,
    color: colors.gray,
    paddingLeft: 5,
    textDecorationLine: 'underline',
  },
  language: {
    height: 14,
    width: 14,
    resizeMode: 'contain',
  },
  languageview: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  commentView: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    flex: 1,
    marginRight: 1,
    justifyContent: 'center'
  },
  workplaceimage: {
    height: HEIGHT * 0.35,
    width: '100%',
    borderRadius: 10,
    marginVertical: 5,
    backgroundColor: '#f5f5f5',
    borderWidth:1,
    borderColor:'#f5f5f5',
  },
  likeview: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  liketext: {
    fontFamily: fonts.medium,
    fontSize: 10,
    color: colors.gray7,
  },
  dotimage: {
    height: 5,
    width: 5,
    resizeMode: 'contain',
    margin: 5,
  },
  likeimage: {
    height: 15,
    width: 16,
    resizeMode: 'contain',
  },
  like: {
    fontFamily: fonts.semiBold,
    fontSize: 11,
    color: '#828282', // colors.blue,
    paddingLeft: 5,
  },
  companyView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
  },
  itemContainer: {
    marginHorizontal: 20,
    marginBottom:20,
    borderTopColor: colors.borderBottomColor,
    borderTopWidth: 1,
    paddingTop:10
  },
  monthAgo: {
    color: '#828282',
    fontFamily: fonts.regular,
    fontSize: fontSize.mini,
  },
  commentLikesView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  letterInitial: {
    height: 40,
    width: 40,
    marginRight: 10,
    borderRadius:20,
    backgroundColor: colors.black,
    alignItems:'center',
    justifyContent:'center'
  },
  letter:{
    color:'white',
    fontFamily:fonts.bold,
    zIndex:9999,
    fontSize:16
  },
  toggleText: {
    color: '#007BFF',
    marginTop: 4,
    fontSize: 14,
  },
});
