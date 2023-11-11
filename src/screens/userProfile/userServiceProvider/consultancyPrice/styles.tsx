import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  pricing: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.black,
    paddingHorizontal: 20,
    marginVertical: 20,
  },
  rowView: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    width: 185,
    height: 30,
    alignItems: 'center',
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
  pointsCircle2: {
    height: 22,
    width: 22,
    borderColor: colors.lightgrey,
    borderRadius: 11,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  points2: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.lightgrey,
    paddingLeft: 5,
    paddingRight: 10,
  },
});
