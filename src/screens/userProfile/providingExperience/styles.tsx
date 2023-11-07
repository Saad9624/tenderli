import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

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
    paddingVertical: 20,
    alignItems: 'center',
  },
  layoutimage: {
    height: 24,
    width: 24,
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

});
