import {StyleSheet} from 'react-native';
import fontSize from '../../utils/fontSize';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  rowJustify: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    marginVertical: 5,
    borderBottomColor: '#DCDCDC',
    borderBottomWidth: 1,
    paddingBottom: 15,
  },
  columnJusty: {
    marginTop: 10,
    marginVertical: 5,
    borderBottomColor: '#DCDCDC',
    borderBottomWidth: 1,
    paddingBottom: 15,
  },
  tagView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ECECEC',
    marginHorizontal: 5,
    borderRadius: 10,
  },
  packageBox: {
    borderColor: '#ECECEC',
    borderWidth: 1,
    padding: 15,
    marginVertical: 15,
    borderRadius: 10,
  },
  tabBar: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 4,
    paddingBottom: 10,
    borderBottomColor: '#ECECEC',
  },
  tabText: {
    fontFamily: fonts.semiBold,
    color: '#828282',
  },
  detail: {
    color: '#828282',
    fontFamily: fonts.regular,
    fontSize: fontSize.small,
  },
  price: {
    color: colors.blue,
    fontFamily: fonts.extraBold,
    fontSize: fontSize.small,
  },
  desc: {
    color: '#828282',
    fontFamily: fonts.regular,
    fontSize: fontSize.small,
    marginTop: 5,
    lineHeight: 20,
  },
  heading: {
    color: 'black',
    fontFamily: fonts.medium,
    fontSize: fontSize.medium,
  },
  container: {
    marginHorizontal: 20,
  },
  tagText: {
    paddingVertical: 5,
    fontSize: fontSize.mini,
    color: '#828282',
    fontFamily: fonts.regular,
  },
});
