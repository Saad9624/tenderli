import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  mapView: {
    height: 700,
    width: '100%',
    resizeMode: 'contain',
    alignSelf: 'center',
  },
});
