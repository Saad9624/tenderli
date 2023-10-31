import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  notice: {
    fontFamily: fonts.extraBold,
    fontSize: 24,
    color: colors.black,
    alignSelf: 'center',
    position: 'absolute',
    top: '10%',
  },
  imageview: {
    height: 42,
    width: 42,
    resizeMode: 'contain',
    alignSelf: 'center',
    position: 'absolute',
    bottom: '50%',
  },
  noticetext: {
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.black,
    alignSelf: 'center',
    position: 'absolute',
    bottom: '42%',
  },
  detail: {
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.greyShade,
    alignSelf: 'center',
    lineHeight: 26,
    paddingHorizontal: 20,
    position: 'absolute',
    bottom: '28%',
  },
});
