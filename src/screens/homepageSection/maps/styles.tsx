import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';
import fontSize from '../../../utils/fontSize';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  mapView: {
    height: 700,
    width: '100%',
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  mapitems: {
    backgroundColor: colors.white,
    borderRadius: 15,
    alignItems: 'flex-start',
    flexDirection: 'row',
    padding: 10,
    paddingHorizontal: 15,
  },
  mapitemtext: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
    color: colors.black,
  },
  description: {
    fontFamily: fonts.medium,
    fontSize: fontSize.small,
    color: colors.lightgrey,
    marginTop: 2,
  },
  tlogo: {
    height: 24,
    width: 24,
    resizeMode: 'contain',
    marginRight: 10,
  },
});
