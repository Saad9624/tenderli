import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';
import fontSize from '../../../utils/fontSize';

export default StyleSheet.create({
  container: {
    marginHorizontal: 20,
  },
  categoryBox: {
    borderColor: '#EFEFEF',
    borderWidth: 1,
    padding: 10,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 25,
    marginVertical: 10,
  },
  catImage: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkBox: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
    marginRight: 10,
  },
  categoryName: {
    fontFamily: fonts.medium,
    fontSize: fontSize.medium,
    color: 'black',
  },
  desc: {
    fontFamily: fonts.medium,
    fontSize: fontSize.small,
    color: '#828282',
    marginTop: 5,
  },
  dsocunt: {
    fontSize: fontSize.small,
    color: '#828282',
    marginTop: 5,
    fontStyle: 'italic',
    fontWeight: '500',
    lineHeight: 19,
  },
  discountText: {
    padding: 7,
    color: colors.blue,
    paddingHorizontal: 20,
    fontFamily: fonts.bold,
    fontSize: fontSize.large,
  },
  discountBtn: {
    borderColor: colors.blue,
    borderWidth: 1,
    borderRadius: 20,
  },
  rate: {
    fontStyle: 'italic',
    fontSize: fontSize.large,
    marginTop: 10,
    fontWeight: 'bold',
  },
});
