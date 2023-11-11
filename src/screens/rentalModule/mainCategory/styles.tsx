import {StyleSheet} from 'react-native';
import {fonts} from '../../../utils';
import fontSize from '../../../utils/fontSize';

export default StyleSheet.create({
  categoryBox: {
    borderColor: '#EFEFEF',
    borderWidth: 1,
    padding: 10,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 25,
    paddingEnd: 30,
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
  container: {
    marginHorizontal: 20,
  },
});
