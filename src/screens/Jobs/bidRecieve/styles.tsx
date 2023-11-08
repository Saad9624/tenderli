import {StyleSheet} from 'react-native';
import fontSize from '../../../utils/fontSize';
import {colors, fonts} from '../../../utils';
import {HEIGHT, normalize} from '../../../utils/contants';
export default StyleSheet.create({
  jobItemContainer: {
    marginHorizontal: 20,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 30,
  },
  jobImage: {
    backgroundColor: '#f5f5f5',
    width: 80,
    height: 80,
    resizeMode: 'cover',
    borderRadius: 10,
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
    paddingLeft: 15,
    width: '75%',
  },
  jobName: {
    fontSize: fontSize.medium,
    color: 'black',
    fontFamily: fonts.semiBold,
    width: '70%',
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
    marginTop: 10,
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
    marginTop: 10,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#ECECEC',
    borderRadius: 20,
    borderWidth: 1,
    justifyContent: 'center',
    padding: 5,
    paddingHorizontal: 20,
  },
  actionText: {
    color: 'black',
    textDecorationLine: 'underline',
    fontFamily: fonts.medium,
    fontSize: fontSize.small,
  },
  actionImage: {
    width: 15,
    height: 15,
    resizeMode: 'contain',
    marginRight: 5,
  },
  recieved: {
    paddingHorizontal: 0,
  },
  modalView: {
    width: '100%',
    margin: 20,
    paddingHorizontal: 20,
  },
  sortDateBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#ECECEC',
    borderWidth: 1,
    marginVertical: 10,
    borderRadius: 8,
    marginHorizontal: 5,
  },
  btnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  btnText: {
    color: '#828282',
    fontFamily: fonts.regular,
    padding: 10,
    fontSize: fontSize.small,
    paddingVertical: 14,
  },
  sortHeading: {
    color: 'black',
    fontFamily: fonts.regular,
    marginTop: 5,
    fontSize: fontSize.medium,
  },
  price: {
    color: colors.blue,
    fontSize: fontSize.medium,
    fontFamily: fonts.extraBold,
  },
});
