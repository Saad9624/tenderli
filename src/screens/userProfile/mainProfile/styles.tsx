import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';
import fontSize from '../../../utils/fontSize';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
    marginHorizontal: 10,
  },
  headerview: {
    paddingHorizontal: 10,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 20,
  },
  text: {
    fontFamily: fonts.extraBold,
    fontSize: 24,
    color: colors.black,
  },
  imageview: {
    height: 24,
    width: 24,
    resizeMode: 'contain',
  },

  rowview: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderColor: colors.box,
    width: '100%',
    height: 80,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    marginTop: 20,
    marginBottom: 20,
    marginHorizontal: 10,
  },
  circleJ: {
    height: 56,
    width: 56,
    backgroundColor: colors.gray3,
    borderRadius: 27,
    justifyContent: 'center',
    alignItems: 'center',
  },
  jText: {
    fontFamily: fonts.extraBold,
    fontSize: 32,
    color: colors.white,
  },
  user: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.black,
    paddingLeft: 10,
    lineHeight: 24,
  },
  profile: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.black,
    paddingLeft: 10,
    marginTop: 5,
  },
  rightarrow: {
    height: 24,
    width: 24,
    resizeMode: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  column: {
    flexDirection: 'column',
    paddingLeft: 10,
  },
  profileItems: {
    height: 96,
    borderColor: colors.box,
    borderWidth: 1,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 10,
    marginVertical: 10,
  },
  boxView: {
    // padding: 10,
    flex: 1,
  },

  items: {
    fontFamily: fonts.bold,
    fontSize: 12,
    color: colors.black,
    lineHeight: 18,
    fontWeight: '600',
    paddingBottom: 5,
  },
  details: {
    fontFamily: fonts.light,
    fontSize: 10,
    color: colors.black,
    lineHeight: 16,
  },
  settingsView: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginHorizontal: 10,
    paddingVertical: 20,
    borderBottomColor: colors.box,
    borderBottomWidth: 1,
  },
  itemtext: {
    fontFamily: fonts.regular,
    fontSize: fontSize.small,
    color: colors.black,
    paddingLeft: 20,
  },
  breadCrumb: {
    paddingHorizontal: 20,
  },
});
