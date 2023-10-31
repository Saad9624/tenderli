import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  notice: {
    fontFamily: fonts.extraBold,
    fontSize: 24,
    color: colors.black,
    alignSelf: 'center',
    marginTop: 20,
  },
});
