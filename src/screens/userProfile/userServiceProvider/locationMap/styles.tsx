import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  rowView: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    paddingVertical: 20,
  },
  location: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.black,
  },
  curenttext: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.blue,
    textDecorationLine: 'underline',
  },
  map: {
    height: 180,
    width: 340,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  row1: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
  },
  locationMap: {
    marginHorizontal: 20,
  },
});
