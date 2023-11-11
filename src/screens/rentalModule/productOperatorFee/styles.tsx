import {StyleSheet} from 'react-native';
import {fonts} from '../../../utils';
import fontSize from '../../../utils/fontSize';

export default StyleSheet.create({
  container: {
    marginHorizontal: 10,
    marginBottom: 60,
    flex: 1,
  },
  categoryBox: {
    borderColor: '#EFEFEF',
    borderWidth: 1,
    padding: 15,
    borderRadius: 10,
    paddingVertical: 15,
    marginVertical: 10,
    flex: 1,
    margin: 10,
  },
  catImage: {
    width: 35,
    height: 35,
    resizeMode: 'contain',
  },
  categoryName: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.small,
    color: 'black',
    marginTop: 15,
  },
  desc: {
    fontFamily: fonts.medium,
    fontSize: fontSize.mini,
    color: '#828282',
    marginTop: 5,
  },
});
