import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';
import fontSize from '../../../utils/fontSize';

export default StyleSheet.create({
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
  addImageView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: '#ECECEC',
    paddingVertical: 20,
  },
  addView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    borderColor: '#ECECEC',
    paddingVertical: 20,
    borderWidth: 1,
    marginLeft: 5,
  },
  addImage: {
    color: colors.blue,
    textDecorationLine: 'underline',
    fontSize: fontSize.small,
    fontFamily: fonts.medium,
    marginTop: 8,
  },
  add: {
    color: '#828282',
    fontSize: fontSize.medium,
    fontFamily: fonts.light,
    marginTop: 5,
  },
  gallery: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
  },
  plus: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
  },
});
