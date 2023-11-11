import {StyleSheet} from 'react-native';
import {fonts} from '../../../utils';
import fontSize from '../../../utils/fontSize';

export default StyleSheet.create({
  bottomSection: {
    bottom: 40,
    position: 'absolute',
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  backText: {
    color: '#828282',
    fontFamily: fonts.bold,
    fontSize: fontSize.medium,
  },
  nextBtn: {
    backgroundColor: 'black',
    borderRadius: 5,
  },
  nextText: {
    padding: 12,
    paddingHorizontal: 40,
    color: 'white',
    fontFamily: fonts.bold,
    fontSize: fontSize.medium,
  },
  container: {
    flex: 1,
  },
});
