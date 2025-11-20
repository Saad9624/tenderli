import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  uploadtext: {
    fontFamily: fonts.bold,
    fontSize: 13,
    color: colors.black,
  },
  uploadbox: {
    height: 153,
    width: '100%',
    borderColor: colors.blue,
    borderStyle: 'dashed',
    borderWidth: 2,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 20,
  },
  upload: {
    height: 24,
    width: 24,
    resizeMode: 'contain',
  },
  pickedImagea: {
    height: '100%',
    width: '100%',
    resizeMode: 'contain',
  },
  add: {
    fontFamily: fonts.medium,
    fontSize: 10,
    color: colors.blue,
    textDecorationLine: 'underline',
    paddingTop: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 10,
  },

  box: {
    height: 51,
    width: 53,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.box,
    margin: 5,
  },
  plus: {
    height: 8,
    width: 8,
    resizeMode: 'contain',
    marginLeft: 5,
  },
  more: {
    fontFamily: fonts.medium,
    fontSize: 10,
    color: colors.gray3,
    marginLeft: 5,
  },
});
