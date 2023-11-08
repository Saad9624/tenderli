import {StyleSheet} from 'react-native';
import {WIDTH} from '../../utils/contants';
import fontSize from '../../utils/fontSize';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  image: {
    width: 30,
    backgroundColor: '#D9D9D9',
    borderRadius: 25,
    marginRight: 10,
    height: 30,
  },
  nameView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  name: {
    fontSize: fontSize.small,
    color: 'black',
    fontFamily: fonts.semiBold,
  },
  detailText: {
    color: 'white',
    fontFamily: fonts.semiBold,
    fontSize: fontSize.small,
    padding: 5,
  },
  detailBtn: {
    backgroundColor: colors.blue,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 15,
    width: 90,
    flexDirection: 'row',
  },
  desc: {
    fontSize: fontSize.mini,
    color: 'black',
    width: '51%',
    fontFamily: fonts.regular,
    marginTop: 5,
  },
  container: {
    borderColor: '#EBF0FF',
    borderWidth: 0.8,
    flexDirection: 'row',
    padding: 10,
    width: WIDTH * 0.53,
    marginRight: 10,
    borderRadius: 10,
    alignItems: 'flex-start',
  },
  follow: {
    tintColor: 'white',
    width: 13,
    height: 12,
    resizeMode: 'contain',
  },
});
