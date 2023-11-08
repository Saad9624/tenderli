import {StyleSheet} from 'react-native';
import {HEIGHT} from '../../../utils/contants';

export default StyleSheet.create({
  postItem: {
    padding: 10,
    borderColor: '#ECECEC',
    borderWidth: 1,
    borderRadius: 10,
    marginVertical: 10,
  },
  postImageStyle: {
    height: HEIGHT * 0.2,
    width: '100%',
    borderRadius: 10,
    marginVertical: 5,
  },
});
