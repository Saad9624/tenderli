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
  dot: {
    height: 10,
    width: 10,
    backgroundColor: 'grey',
    marginHorizontal: 4,
    borderRadius: 5,
  },
  activeDot: {
    backgroundColor: 'white',
    width: 10,
    height: 10,
    borderRadius:5
  },
  container: {
    flexDirection: 'row',
    alignSelf: 'center',
    marginTop: 10,
    position:'absolute',
    bottom:20,
    alignItems:'center'
  },
  fixedHeader: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    zIndex: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
