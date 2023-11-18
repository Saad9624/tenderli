import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  close: {
    height: 12,
    width: 12,
    resizeMode: 'contain',
  },
  headerview: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingTop: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  postuser: {
    height: 38,
    width: 38,
    resizeMode: 'contain',
    marginLeft: 20,
  },
  tabview: {
    height: 40,
    width: 90,
    borderColor: colors.borderGray,
    borderRadius: 48,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  post: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.gray3,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
