import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';
import {HEIGHT} from '../../utils/contants';
import fontSize from '../../utils/fontSize';

export default StyleSheet.create({
  card: {
    height: HEIGHT * 0.39,
    width: '100%',
    alignSelf: 'center',
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
    overflow:'hidden'
  },
  hiringText: {
    fontFamily: fonts.semiBold,
    fontSize: 15,
    color: colors.darkgrey,
  },
  detail: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.lightgrey,
    flex: 5,
    lineHeight: 20,
    textTransform:'capitalize'
  },
  locationText: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.blue,
    textDecorationLine: 'underline',
    maxWidth:'70%'
  },
  date: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.lightBlack,
    textDecorationLine: 'underline',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
    alignItems: 'flex-end',
  },
  language: {
    height: 12,
    width: 12,
    resizeMode: 'contain',
  },
  translation: {
    fontFamily: fonts.semiBold,
    fontSize: 8,
    color: colors.gray,
    textDecorationLine: 'underline',
  },
  itemContainer: {
    marginHorizontal: 20,
    marginVertical: 10,
    zIndex: -1,
  },
  reviewBtn: {
    backgroundColor: '#333333',
    borderRadius: 20,
  },
  reviewText: {
    color: 'white',
    fontFamily: fonts.bold,
    fontSize: 12,
    paddingVertical: 7,
    paddingHorizontal: 15,
  },
  price: {
    color: colors.blue,
    fontFamily: fonts.extraBold,
    fontSize: fontSize.large,
  },
  heart: {
    width: 25,
    height: 25,
    alignSelf: 'flex-end',
    margin: 20,
    resizeMode: 'contain',
  },
  itemUserImage: {
    width: 50,
    height: 50,
    resizeMode: 'stretch',
    borderRadius: 25,
    marginRight: 10,
  },
  itemUser: {
    color: colors.blue,
    fontFamily: fonts.extraBold,
    fontSize: fontSize.medium,
    textTransform:'capitalize'
  },
  itemLocation: {
    color: colors.white,
    textDecorationLine: 'underline',
    marginTop: 3,
    fontFamily: fonts.medium,
    flex:1,
    marginRight:150
  },
  itemUserPostion: {},
  itemUserContainer: {
    position: 'absolute',
    bottom: 50,
    left: 20,
    alignItems: 'center',
    flexDirection: 'row',
  },
  rating: {
    alignSelf: 'flex-start',
    marginTop: 5,
  },
  rate: {
    fontFamily: fonts.regular,
    color: 'black',
    fontSize: fontSize.mini,
    marginTop: 3,
    marginLeft: 5,
  },
  linear: {
    position: 'absolute',
    top: 0,
    right: 0,
    left: 0,
    bottom: 0,
    backgroundColor: 'black',
    opacity: 0.5,
    borderRadius: 15,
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
});
