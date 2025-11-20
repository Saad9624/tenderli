import {Platform, StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';
import fontSize from '../../../utils/fontSize';

export default StyleSheet.create({
  bottomSection: {
    bottom: 0,
    paddingBottom: Platform.OS == 'ios' ? 40 : 20,
    position: 'absolute',
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    alignItems: 'center',
    backgroundColor: 'white',
  },
  backText: {
    color: '#828282',
    fontFamily: fonts.bold,
    fontSize: fontSize.medium,
  },
  nextBtn: {
    backgroundColor: 'black',
    borderRadius: 5,
    // width: 160,
    alignSelf: 'flex-end',
    marginHorizontal: 20,
    marginTop: 20,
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
    backgroundColor: colors.backgroundColor,
  },
});
