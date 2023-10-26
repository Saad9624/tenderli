import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  hiringView: {
    height: 59,
    width: 180,
    flexDirection: 'row',
    borderRadius: 10,
    position: 'absolute',
    backgroundColor: colors.white,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,

    elevation: 2,
    paddingHorizontal: 15,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 20,
  },
  logo: {
    height: 20,
    width: 20,
    resizeMode: 'contain',
    margin: 5,
  },
  hiringText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.darkgrey,
  },
  description: {
    fontFamily: fonts.light,
    fontSize: 6,
    color: colors.lightgrey,
    lineHeight: 12,
  },
});
