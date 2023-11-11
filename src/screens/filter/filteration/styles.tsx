import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';
import fontSize from '../../../utils/fontSize';

export default StyleSheet.create({
  header: {
    borderBottomColor: '#DCDCDC',
    borderBottomWidth: 1,
    paddingBottom: 15,
  },
  container: {
    paddingHorizontal: 20,
  },
  typeOfRequest: {
    color: 'black',
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
    marginTop: 20,
  },
  tabBar: {
    borderColor: colors.borderColor,
    borderWidth: 1,
    flexDirection: 'row',
    borderRadius: 10,
    marginVertical: 20,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRightColor: colors.borderColor,
    borderRightWidth: 1,
    paddingVertical: 20,
    overflow: 'hidden',
  },
  tabText: {
    color: 'black',
    fontFamily: fonts.regular,
    fontSize: fontSize.small,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  categoryText: {
    fontFamily: fonts.light,
    fontSize: fontSize.small,
    color: 'black',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 2,
  },
  categryView: {
    marginVertical: 10,
    marginBottom: 20,
  },
  row1: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: -20,
  },
  input: {
    flex: 1,
  },
  showCalendar: {
    fontFamily: fonts.light,
    marginBottom: 20,
    marginTop: 10,
    fontSize: fontSize.small,
  },
  bottomView: {
    position: 'absolute',
    bottom: 50,
    width: '90%',
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    alignSelf: 'center',
  },
  clearAll: {
    textDecorationLine: 'underline',
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
  },
  applyFilter: {
    backgroundColor: colors.blue,
    borderRadius: 10,
  },
  apply: {
    padding: 15,
    paddingHorizontal: 30,
    color: 'white',
    fontFamily: fonts.bold,
  },
});
