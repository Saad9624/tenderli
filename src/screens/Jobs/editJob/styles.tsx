import {StyleSheet} from 'react-native';

export default StyleSheet.create({
  addBtn: {
    backgroundColor: '#ECECEC',
    marginHorizontal: 20,
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    height: 120,
  },
  gallery: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
  },
  locationComponent: {
    marginHorizontal: 20,
  },
});
