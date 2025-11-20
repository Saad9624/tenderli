import {Platform} from 'react-native';
import {normalize} from './contants';

export default {
  mini: normalize(Platform.OS == 'android' ? 12 : 8),
  small: normalize(Platform.OS == 'android' ? 14 : 10.5),
  medium: normalize(Platform.OS == 'android' ? 15 : 11.5),
  large: normalize(Platform.OS == 'android' ? 17 : 14),
  xlarge: normalize(Platform.OS == 'android' ? 19 : 16),
};
