import {StyleSheet} from 'react-native';
import {HEIGHT} from '../../utils/contants';

export default StyleSheet.create({
  imageHeader: {
    backgroundColor: '#D1D1D6',
    height: HEIGHT * 0.45,
  },
  actionHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  actionBtn: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
  },
});
