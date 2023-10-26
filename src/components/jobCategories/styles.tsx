import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  jobsView: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.black,
  },
  categoryView: {
    paddingHorizontal: 6,
    paddingVertical: 20,
    borderBottomColor: colors.borderGray,
    borderBottomWidth: 1,
  },
});
