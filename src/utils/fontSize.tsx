import {Platform} from 'react-native';
import {normalize} from './contants';

export default {
  mini: normalize(Platform.OS == 'android' ? 11 : 8),
  small: normalize(Platform.OS == 'android' ? 13 : 10.5),
  medium: normalize(Platform.OS == 'android' ? 14 : 11.5),
  large: normalize(Platform.OS == 'android' ? 16.5 : 14),
  xlarge: normalize(Platform.OS == 'android' ? 18 : 16),
};
