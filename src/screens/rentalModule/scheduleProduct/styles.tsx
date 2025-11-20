import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';
import fontSize from '../../../utils/fontSize';

export default StyleSheet.create({
  container: {
    marginHorizontal: 20,
    flex: 1,
  },
  available: {
    fontFamily: fonts.semiBold,
    color: 'black',
    fontSize: fontSize.medium,
  },
  desc: {
    fontFamily: fonts.regular,
    color: '#828282',
    fontSize: fontSize.small,
    marginVertical: 10,
    lineHeight: 22,
  },
  calenderbox: {
    paddingHorizontal: 20,
    marginTop: -10,
  },

  selectDate: {
    fontFamily: fonts.semiBold,
    color: 'black',
    fontSize: fontSize.medium,
    marginTop: 20,
  },
  calendarView: {
    borderColor: colors.borderColor,
    borderWidth: 1,
    borderRadius: 20,
    marginVertical: 10,
    marginTop: 20,
  },
  timeView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  timer: {
    borderColor: colors.borderColor,
    borderWidth: 1,
    borderRadius: 30,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  time: {
    padding: 15,
    paddingHorizontal: 20,
    color: '#828282',
    fontFamily: fonts.medium,
    fontSize: fontSize.small,
  },
  editBtn: {
    width: 20,
    resizeMode: 'contain',
    height: 20,
    marginRight: 10,
  },
  editText: {
    color: colors.blue,
    fontFamily: fonts.semiBold,
    fontSize: fontSize.small,
  },
});
