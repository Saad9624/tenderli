import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';
import fontSize from '../../../utils/fontSize';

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
    fontFamily: fonts.semiBold,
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
    paddingVertical: 10,
  },
  date: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.lightgrey,
    paddingHorizontal: 20,
  },
  bidview: {
    flexDirection: 'row',
    paddingVertical: 20,
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomWidth: 2,
    borderBottomColor: colors.jobrequest,
  },
  bottomView: {
    flexDirection: 'row',
    paddingVertical: 20,
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderTopWidth: 2,
    borderTopColor: colors.jobrequest,
    position: 'absolute',
    bottom: 15,
    width: '100%',
  },
  dollarview: {
    height: 50,
    width: 130,
    borderColor: '#DCDCDC',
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
  service: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.gray1,
    width: '70%',
  },
  fees: {
    fontFamily: fonts.bold,
    fontSize: fontSize.mini,
    color: colors.blue,
    textDecorationLine: 'underline',
  },
  secureview: {
    paddingHorizontal: 20,
    borderBottomWidth: 2,
    borderBottomColor: colors.jobrequest,
  },

  byclick: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.gray,
    marginVertical: 20,
  },
  confirmBtn: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
    color: colors.blue,
    marginBottom: 20,
    textDecorationLine: 'underline',
  },
  rowview: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  offerButton: {
    height: 50,
    width: 160,
    backgroundColor: colors.blue,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  offertext: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.white,
  },
});
