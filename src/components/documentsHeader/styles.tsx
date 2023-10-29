import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    height: 50,
    borderBottomColor: colors.jobrequest,
    borderBottomWidth: 1,
    marginTop: 20,
  },
  mainheading: {
    color: colors.black,
    fontSize: 16,
    fontFamily: fonts.extraBold,
    paddingHorizontal: 10,
  },

  imageView: {
    resizeMode: 'contain',
    height: 12,
    width: 12,
  },
  picture: {
    height: 15,
    width: 15,
    resizeMode: 'contain',
  },
});
