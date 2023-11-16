import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';
import fontSize from '../../../utils/fontSize';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  paymentView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomColor: colors.box,
    borderBottomWidth: 1,
    width: '90%',
    alignSelf: 'center',
    paddingVertical: 15,
  },
  text: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
    color: colors.black,
    paddingLeft: 20,
  },
  arrow: {
    height: 24,
    width: 24,
    resizeMode: 'contain',
  },
});
