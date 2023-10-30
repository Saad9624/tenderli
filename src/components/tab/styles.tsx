import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  tabView: {
    flex: 1,
    height: 48,
    width: 140,
    borderColor: colors.blue,
    borderRadius: 22,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 12,
    marginBottom: 20,
    borderWidth: 1,
  },
  tabtext: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.blue,
    margin: 8,
  },
  tabImage: {
    height: 18,
    width: 18,
    resizeMode: 'contain',
  },
});
