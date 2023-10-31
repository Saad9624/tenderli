import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  row: {
    flexDirection: 'row',
    borderBottomColor: colors.category,
    borderBottomWidth: 1,
    alignSelf: 'center',
    paddingHorizontal: 40,
    justifyContent: 'space-between',
    paddingVertical: 20,
    position: 'relative',
    top: '10%',
  },
  userimage: {
    height: 46,
    width: 46,
    resizeMode: 'contain',
  },
  username: {
    fontFamily: fonts.bold,
    fontSize: 13,
    color: colors.black,
    paddingLeft: 10,
  },
  detail: {
    fontFamily: fonts.light,
    fontSize: 10,
    color: colors.black,
    paddingLeft: 10,
    lineHeight: 17,
  },
  time: {
    fontFamily: fonts.light,
    fontSize: 10,
    color: colors.gray3,
  },
  column: {
    flexDirection: 'column',
    width: '90%',
  },
});
