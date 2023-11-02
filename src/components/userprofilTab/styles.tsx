import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  nexttab: {
    height: 50,
    width: 120,
    backgroundColor: colors.lightBlack,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  
  },
  next: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.white,
  },
  back: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.gray3,
    textDecorationLine: 'underline',
  },
  tabview: {
    position: 'absolute',
    bottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  addmore: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.blue,
  },
  addtab: {
    height: 50,
    width: 120,
    borderColor: colors.blue,
    borderWidth: 1,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
