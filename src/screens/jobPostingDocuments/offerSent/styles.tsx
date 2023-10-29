import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  tenderlylogo: {
    height: 102,
    width: 102,
    resizeMode: 'center',
    alignSelf: 'center',
    position: 'absolute',
    bottom: '55%',
  },
  offer: {
    fontFamily: fonts.extraBold,
    fontSize: 24,
    color: colors.black,
    position: 'absolute',
    bottom: '45%',
    alignSelf: 'center',
  },
  offersend: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.gray1,
    position: 'absolute',
    bottom: '35%',
    alignSelf: 'center',
    paddingHorizontal: 20,
    lineHeight: 28,
  },
});
