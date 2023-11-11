import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  enter: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.gray1,
    paddingHorizontal: 20,
    lineHeight: 18,
    paddingVertical: 20,
  },
  enternumber: {
    fontFamily: fonts.extraBold,
    fontSize: 20,
    color: colors.black,
    paddingHorizontal: 20,
  },
  codebox: {
    height: 50,
    width: 170,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.jobrequest,
    paddingHorizontal: 20,
    flexDirection: 'row',
    marginLeft: 20,
    marginTop: 10,
    justifyContent: 'space-around',
  },
  input: {
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.gray1,
  },
  dontsend: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.gray,
    fontWeight: '500',
  },
  send: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.gray,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  row: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
});
