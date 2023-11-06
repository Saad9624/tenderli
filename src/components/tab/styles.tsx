import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  tabView: {
    flex: 1,
    width: 140,
    borderColor: colors.blue,
    borderRadius: 28,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 12,
    marginBottom: 20,
    borderWidth: 1,
  },
  tabtext: {
    fontFamily: fonts.bold,
    fontSize: 13,
    color: colors.blue,
    marginStart: 15,
    paddingVertical: 13,
  },
  tabImage: {
    height: 18,
    width: 18,
    resizeMode: 'contain',
  },
});
