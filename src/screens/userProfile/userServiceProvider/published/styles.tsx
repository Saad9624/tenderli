import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    paddingHorizontal: 20,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    
  },
  tenderlylogo: {
    height: 102,
    width: 102,
    resizeMode: 'center',
    alignSelf: 'center',
  },
  offer: {
    fontFamily: fonts.extraBold,
    fontSize: 24,
    color: colors.black,
    textAlign: 'center',
    paddingTop: 20,
  },

  offersend: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.gray1,
    lineHeight: 28,
    paddingTop: 20,
  },
});
