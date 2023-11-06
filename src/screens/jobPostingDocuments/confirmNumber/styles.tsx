import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  enter: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: '#4F4F4F',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  numberbox: {
    width: 175,
    height: 50,
    borderColor: colors.jobrequest,
    borderWidth: 1,
    borderRadius: 8,
    margin: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendagain: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
    color: colors.gray,
    textDecorationLine: 'underline',
  },
  didntsend: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.gray,
    fontWeight: '500',
  },
  row: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    borderBottomColor: colors.jobrequest,
    borderBottomWidth: 1,
    paddingBottom: 30,
    marginBottom: 30,
  },
});
