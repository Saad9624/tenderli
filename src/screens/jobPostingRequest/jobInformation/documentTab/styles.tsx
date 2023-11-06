import {StyleSheet} from 'react-native';
import {HEIGHT, WIDTH} from '../../../../utils/contants';

export default StyleSheet.create({
  doc: {
    resizeMode: 'stretch',
    width: WIDTH * 0.35,
    height: HEIGHT * 0.21,
  },
  docView: {
    width: WIDTH * 0.37,
    height: HEIGHT * 0.22,
    borderColor: '#ECECEC',
    borderWidth: 1,
    marginRight: 20,
    marginBottom: 10,
    padding: 5,
    borderRadius: 5,
  },
  line: {
    width: '90%',
    alignSelf: 'center',
  },
});
