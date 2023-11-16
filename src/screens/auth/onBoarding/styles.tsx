import {Platform} from 'react-native';
import {StyleSheet, Dimensions} from 'react-native';
import {colors, fonts} from '../../../utils';
import fontSize from '../../../utils/fontSize';
import {HEIGHT, WIDTH} from '../../../utils/contants';

const {width, height} = Dimensions.get('window');

export default StyleSheet.create({
  gradient: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  container: {
    flex: 1,
  },
  flatList: {
    flex: 1,
    height: HEIGHT / 1.2,
  },
  wrapper: {
    // backgroundColor: 'red',
    //paddingTop:-600
  },

  slide: {
    width: WIDTH,
    // height: HEIGHT,
    // marginTop: 50
  },
  imgBackground: {
    width,
    height,
    backgroundColor: 'transparent',
    position: 'absolute',
  },

  image: {
    width,
    height,
  },
  swiperView: {
    flex: 1,
  },
  btnView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  registerBtn: {
    flex: 1,
    // backgroundColor: Colors.blueBtn,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,

    height: 35,
  },
  btnText: {
    color: 'white',
  },
  loginBtnText: {},
  loginBtn: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
  guestText: {
    alignSelf: 'center',
    color: 'white',
  },
  marginWrapper: {
    flex: 1,
    // paddingHorizontal: VS(20),
  },
  separater: {
    marginHorizontal: 5,
  },
  dot: {
    marginLeft: 5,
    marginRight: 5,
    backgroundColor: 'grey',
  },
  activeDot: {
    backgroundColor: '#fff',
    marginLeft: 5,
    marginRight: 5,
  },
  paginationStyle: {
    bottom: 30,
  },
  subHeading: {
    marginVertical: 10,
    fontFamily: fonts.medium,
    textAlign: 'center',
    fontSize: fontSize.medium,
    marginHorizontal: 40,
    color: '#828282',
    lineHeight: 20,
  },
  asDeal: {
    lineHeight: 22,
    fontFamily: fonts.regular,
    textAlign: 'center',
    fontSize: 13,
    marginHorizontal: 30,
  },
  heading: {
    color: 'black',
    fontSize: fontSize.xlarge,
    alignSelf: 'center',
    fontFamily: fonts.semiBold,
    textAlign: 'center',
    paddingHorizontal: 40,
    lineHeight: 25,

    // marginTop: 80
  },
  languageView: {
    flexDirection: 'row',
    alignSelf: 'flex-end',
    marginTop: 60,
    alignItems: 'center',
    marginHorizontal: 20,
  },
  flag: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
    marginHorizontal: 10,
  },
  dropdown: {
    width: 15,
    height: 15,
    resizeMode: 'contain',
    marginHorizontal: 10,
    tintColor: 'white',
  },
  lang: {
    color: 'white',
  },
  dotView: {
    alignSelf: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 5,
  },
  loc: {
    width: WIDTH,
    height: HEIGHT,
    alignSelf: 'center',
  },
  skip: {
    color: 'black',
    fontFamily: fonts.semiBold,
    alignSelf: 'center',
    marginVertical: 10,
    fontSize: 15,
  },
  logoView: {
    alignItems: 'center',
    marginTop: 10,
  },
  logo: {
    width: 220,
    height: 180,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  guardianView: {
    alignSelf: 'center',
    borderBottomColor: colors.red,
    borderBottomWidth: 5,
    marginTop: 10,
  },
  loadingView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btn: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
  rightBtn: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
  bottomView: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 20,
    height: 100,
    marginBottom: 10,
    width: '100%',
  },
  textView: {
    backgroundColor: 'white',
    alignContent: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    width: WIDTH,
  },
  textContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    alignContent: 'center',
  },
  nextBtnView: {
    right: 15,
    position: 'absolute',
  },
  goBackView: {
    position: 'absolute',
    left: 15,
  },
  iphone: {
    width: '100%',
    height: '100%',
    alignSelf: 'center',
    resizeMode: 'contain',
    bottom: -130,
    position: 'absolute',
  },
  skipView: {
    position: 'absolute',
    top: 30,
    right: 30,
  },
  skipText: {
    color: 'white',
    fontFamily: fonts.bold,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
