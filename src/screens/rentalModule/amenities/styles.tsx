import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';
import fontSize from '../../../utils/fontSize';

export default StyleSheet.create({
  container: {
    marginHorizontal: 20,
  },
  amenityView: {
    borderColor: colors.borderColor,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    marginVertical: 10,
    borderRadius: 10,
    justifyContent: 'space-between',
  },
  amenityText: {
    color: 'black',
    fontFamily: fonts.medium,
    fontSize: fontSize.medium,
  },
  amenityImage: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
    marginRight: 10,
  },
  amenityCounter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  minus: {
    backgroundColor: '#F1F1F1',
    width: 40,
    height: 40,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  action: {
    color: 'black',
    fontFamily: fonts.regular,
    fontSize: 24,
    marginTop: -2,
  },
  counter: {
    backgroundColor: 'white',
    width: 50,
    height: 50,
    borderRadius: 5,
    marginHorizontal: 10,
    borderColor: '#C5C5C5',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plus: {
    backgroundColor: '#F1F1F1',
    width: 40,
    height: 40,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
