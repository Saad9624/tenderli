import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../../utils';
import fontSize from '../../../../utils/fontSize';
import {HEIGHT} from '../../../../utils/contants';

export default StyleSheet.create({
  pageView: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: HEIGHT,
  },
  tenderlylogo: {
    height: 102,
    width: 102,
    resizeMode: 'center',
    alignSelf: 'center',
  },
  offer: {
    fontFamily: fonts.extraBold,
    fontSize: fontSize.large,
    color: colors.black,
    textAlign: 'center',
    paddingTop: 20,
  },

  offersend: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
    color: colors.gray1,
    lineHeight: 28,
    paddingTop: 20,
    textAlign: 'center',
  },
});
