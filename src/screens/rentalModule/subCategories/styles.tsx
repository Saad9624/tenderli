import {StyleSheet} from 'react-native';
import {fonts} from '../../../utils';
import fontSize from '../../../utils/fontSize';

export default StyleSheet.create({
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
  listContainer: {
    paddingHorizontal: 10, // Adjust as needed
    paddingVertical: 10, // Adjust as needed
  },
  catImage: {
    width: 35,
    height: 35,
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
    fontSize: fontSize.small,
    color: 'black',
    marginTop: 15,
  },
  container: {
    marginHorizontal: 10,
    marginBottom: 60,
    flex: 1,
  },
});
