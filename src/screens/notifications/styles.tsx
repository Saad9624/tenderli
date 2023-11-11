import {StyleSheet} from 'react-native';
import {fonts} from '../../utils';
import fontSize from '../../utils/fontSize';

export default StyleSheet.create({
  noNotificationView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -100,
  },
  noNotificationText: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.large,
    marginTop: 10,
  },
  des: {
    fontFamily: fonts.regular,
    fontSize: fontSize.medium,
    marginTop: 15,
    color: '#5B5B5B',
    lineHeight: 22,
    paddingHorizontal: 40,
    textAlign: 'center',
  },
});
