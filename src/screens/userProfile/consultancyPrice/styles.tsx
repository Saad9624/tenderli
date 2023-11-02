import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  count: {
    fontFamily: fonts.light,
    fontSize: 12,
    color: colors.gray3,
    textAlign: 'right',
    paddingHorizontal: 20,
  },
  pricing: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.black,
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  rowView: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  points: {
    fontFamily: fonts.bold,
    fontSize: 13,
    color: colors.black,
    padding: 8,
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
});
