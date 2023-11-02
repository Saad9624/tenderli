import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  tabHeader: {
    fontSize: 12,
    color: colors.lightBlack,
    fontFamily: fonts.semiBold,
    paddingHorizontal: 10,
    paddingBottom: 10,
    paddingTop: 15,
  },
  input: {
    color: colors.gray3,
    fontSize: 12,
    fontFamily: fonts.regular,
  },
  imageView: {
    height: 18,
    width: 18,
    resizeMode: 'contain',
  },
  container: {
    borderColor: colors.borderGray,
    flex: 1,
    height: 38,
    width: 160,
    borderRadius: 4,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    margin: 5,
  },
});
