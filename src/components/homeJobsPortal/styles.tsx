import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  jobsView: {
    flexDirection: 'column',
    alignItems: 'center',
    flex: 1,
    // borderTopColor: colors.borderGray,
    borderBottomColor: colors.borderBottomColor,
    borderBottomWidth: 2,
    // borderTopWidth: 1,
    paddingTop: 20,
    paddingBottom: 20,
  },
  jobsimage: {
    height: 22,
    width: 22,
    resizeMode: 'contain',
  },
  text: {
    fontFamily: fonts.bold,
    fontSize: 12,
    color: '#717171',
    paddingTop: 8,
  },
});
