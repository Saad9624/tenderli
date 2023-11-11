import {StyleSheet} from 'react-native';
import {fonts} from '../../../utils';
import fontSize from '../../../utils/fontSize';

export default StyleSheet.create({
  container: {
    marginHorizontal: 20,
  },
  editImage: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  priceView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  price: {
    color: 'black',
    fontFamily: fonts.extraBold,
    fontSize: 30,
    marginRight: 10,
  },
  priceContainer: {
    borderColor: 'black',
    borderWidth: 1,
    padding: 15,
    borderRadius: 20,
    marginVertical: 10,
  },
  baseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 20,
  },
  h1: {
    fontFamily: fonts.regular,
    fontSize: fontSize.small,
    color: 'black',
  },
});
