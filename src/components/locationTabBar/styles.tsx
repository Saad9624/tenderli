import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  tabHeader: {
    fontSize: 12,
    color: colors.black,
    fontFamily: fonts.semiBold,
    paddingHorizontal: 10,
    paddingBottom: 10,
    paddingTop: 15,
  },
  input: {
    color: colors.gray3,
    fontSize: 12,
    fontFamily: fonts.regular,
    width: '60%',
    textAlign:'justify'
  },
  imageView: {
    height: 16,
    width: 16,
    resizeMode: 'contain',
  },
  container: {
    borderColor: colors.box,
    height: 40,
    width: 160,
    borderRadius: 4,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    margin: 5,
  },
});
