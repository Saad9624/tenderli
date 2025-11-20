import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../../utils';
import fontSize from '../../../../utils/fontSize';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },

  layout: {
    height: 86,
    width: 86,
    backgroundColor: colors.box,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },

  layoutview: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  layoutimage: {
    height: 24,
    width: 24,
    resizeMode: 'contain',
  },
  imageSelection: {
    height: 100,
    width: 100,
    resizeMode: 'contain',
  },
  add: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.blue,
    textDecorationLine: 'underline',
    paddingLeft: 10,
  },
  count: {
    fontFamily: fonts.light,
    fontSize: 12,
    color: colors.gray3,
    textAlign: 'right',
    paddingHorizontal: 20,
  },
  rowView: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    width: 185,
    height: 30,
    alignItems: 'center',
    marginBottom: 20,
  },
  points: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.black,
    paddingLeft: 5,
    paddingRight: 15,
  },
  pointsCircle: {
    height: 22,
    width: 22,
    borderColor: colors.blue,
    borderRadius: 11,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    height: 8,
    width: 8,
    backgroundColor: colors.blue,
    borderRadius: 4,
  },
  serveText: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
    color: colors.blackback,
    paddingLeft: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 10,
    marginTop: 20,
    marginBottom: 30,
  },
  serverBox: {
    borderColor: colors.border,
    borderWidth: 1,
    flex: 1,
    height: 140,
    marginHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 10,
    borderRadius: 10,
  },
  serverSelectedBorder: {
    borderColor: colors.border,
    borderWidth: 1,
    flex: 1,
    height: 140,
    marginHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 10,
    borderRadius: 10,
  },
  serveType: {},
});
