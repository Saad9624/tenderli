import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  forgettext: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.blue,
  },
  forgetView: {
    alignSelf: 'flex-end',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderColor: colors.blue,
    paddingTop: 20,
    marginBottom: 20,
  },
});
