import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';
import fontSize from '../../utils/fontSize';

export default StyleSheet.create({
  headerBackground: {
    height: 100,
    alignSelf: 'center',
    borderRadius: 10,
    width: '100%',
    backgroundColor: 'red',
    marginTop: 20,
    resizeMode: 'cover',
  },
  userImage: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
    borderRadius: 40,
    backgroundColor: 'black',
  },
  imageContainer: {
    width: 80,
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 45,
    borderColor: 'white',
    borderWidth: 5,
    marginTop: -45,
    marginLeft: 15,
  },
  nameSection: {
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  rowAlign: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  userName: {
    color: 'black',
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
  },
  level: {
    marginLeft: 10,
    borderColor: 'black',
    borderWidth: 1,
    borderRadius: 10,
  },
  levelText: {
    fontFamily: fonts.extraBold,
    fontSize: fontSize.mini,
    paddingVertical: 1,
    paddingHorizontal: 10,
  },
  connectBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.blue,
    borderRadius: 210,
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  followBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.blue,
    borderRadius: 210,
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  plusBtn: {
    width: 15,
    height: 15,
    resizeMode: 'contain',
    tintColor: colors.blue,
    marginRight: 2,
  },
  connectText: {
    padding: 5,
    color: colors.blue,
    fontFamily: fonts.bold,
    fontSize: fontSize.small,
  },
  followText: {
    padding: 5,
    color: colors.white,
    fontFamily: fonts.bold,
    fontSize: fontSize.small,
  },
  headerContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  jobRole: {
    color: 'black',
    fontFamily: fonts.regular,
    fontSize: fontSize.small,
    marginTop: 2,
  },
  company: {
    color: colors.blue,
    fontFamily: fonts.semiBold,
    fontSize: fontSize.small,
    textDecorationLine: 'underline',
    marginTop: 2,
  },
  locationView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  location: {
    color: 'black',
    fontFamily: fonts.regular,
    fontSize: fontSize.small,
  },
  followers: {
    color: colors.blue,
    fontFamily: fonts.semiBold,
    fontSize: fontSize.small,
    textDecorationLine: 'underline',
    paddingLeft: 5,
  },
});
