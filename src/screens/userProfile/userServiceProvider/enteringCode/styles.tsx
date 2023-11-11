import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  enter: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.gray1,
    paddingHorizontal: 20,
    lineHeight: 18,
    paddingVertical: 20,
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
    marginTop: 30,
    justifyContent: 'space-between',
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
