import {StyleSheet} from 'react-native';
import fontSize from '../../../utils/fontSize';
import {colors, fonts} from '../../../utils';
import {HEIGHT, normalize} from '../../../utils/contants';
export default StyleSheet.create({
  jobItemContainer: {
    marginHorizontal: 20,
    borderRadius: 10,
    marginVertical: 10,
  },
  jobImage: {
    backgroundColor: '#f5f5f5',
    width: '100%',
    height: HEIGHT * 0.35,
    resizeMode: 'cover',
    borderRadius: 10,
    marginVertical: 10,
  },
  detailView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 15,
    marginVertical: 10,
  },
  h1: {
    fontSize: fontSize.mini,
    color: '#828282',
    fontFamily: fonts.semiBold,
    marginTop: 5,
  },
  h2: {
    fontSize: fontSize.medium,
    color: 'black',
    fontFamily: fonts.semiBold,
    marginTop: 10,
    textDecorationLine: 'underline',
  },
  detailSection: {
    paddingLeft: 10,
    width: '100%',
  },
  jobName: {
    fontSize: fontSize.medium,
    color: 'black',
    fontFamily: fonts.semiBold,
  },
  jobDesc: {
    fontSize: fontSize.mini,
    color: '#717171',
    fontFamily: fonts.regular,
    marginTop: 5,
    lineHeight: 20,
  },
  headerSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 10,
    justifyContent: 'space-between',
    width: '100%',
  },
  bidsBtn: {
    flex: 0.4,
    backgroundColor: 'black',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  bidText: {
    color: 'white',
    padding: 10,
    fontFamily: fonts.extraBold,
    fontSize: fontSize.medium,
  },
  breadCrumb: {
    paddingHorizontal: 10,
  },
  desc: {
    fontFamily: fonts.regular,
    fontSize: fontSize.small,
    marginHorizontal: 10,
    color: '#717171',
    lineHeight: 22,
  },
  actionView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginTop: 30,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#ECECEC',
    borderRadius: 20,
    borderWidth: 1,
    justifyContent: 'center',
    padding: 5,
    paddingHorizontal: 15,
  },
  actionText: {
    color: 'black',
    textDecorationLine: 'underline',
    fontFamily: fonts.regular,
    fontSize: fontSize.small,
  },
  actionImage: {
    width: 15,
    height: 15,
    resizeMode: 'contain',
    marginRight: 5,
  },
  modalView: {
    margin: 20,
  },
  actionBottomBtn: {
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    backgroundColor: 'white',
    borderColor: 'black',
    borderWidth: 1,
    borderRadius: 10,
  },
  actionTextBtn: {
    fontFamily: fonts.medium,
    colors: 'black',
    fontSize: fontSize.medium,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 60,
  },
  image: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: 20,
  },
  sortHeading: {
    color: 'black',
    fontFamily: fonts.medium,
  },
});
