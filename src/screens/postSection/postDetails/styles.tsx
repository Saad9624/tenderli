import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  rectangle: {
    height: 150,
    width: 320,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginTop: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  camera: {
    height: 24,
    width: 24,
    resizeMode: 'contain',
  },
  text: {
    fontFamily: fonts.light,
    fontSize: 11,
    color: colors.black,
  },
  bottomtext: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  tendertext: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.black,
  },
  onoff: {
    height: 26,
    width: 40,
    resizeMode: 'contain',
    margin: 5,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowView: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  addtext: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.blue,
    margin: 5,
  },
  locationtext: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.blue,
    textDecorationLine: 'underline',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
});
