import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  stepCountView: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
    marginRight: 5,
  },
  circle: {
    height: 31,
    width: 31,
    backgroundColor: colors.border,
    borderRadius: 15,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  numbers: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.gray3,
  },
  line: {
    backgroundColor: colors.border,
    height: 1,
    flex: 1,
    width: 20,
  },
  text: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.black,
    paddingVertical: 10,
  },
});
