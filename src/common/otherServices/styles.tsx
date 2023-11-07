import {StyleSheet} from 'react-native';
import {WIDTH} from '../../utils/contants';
import fontSize from '../../utils/fontSize';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  image: {
    width: 55,
    backgroundColor: '#D9D9D9',
    borderRadius: 5,
    marginRight: 10,
  },
  nameView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '60%',
  },
  name: {
    fontSize: fontSize.small,
    color: 'black',
    fontFamily: fonts.semiBold,
  },
  detailText: {
    color: 'white',
    fontFamily: fonts.semiBold,
    fontSize: 8,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  detailBtn: {
    backgroundColor: colors.blue,
    borderRadius: 10,
  },
  desc: {
    fontSize: fontSize.mini,
    color: 'black',
    width: '60%',
    fontFamily: fonts.regular,
    marginTop: 5,
  },
  container: {
    borderColor: '#EBF0FF',
    borderWidth: 0.8,
    flexDirection: 'row',
    padding: 10,
    width: WIDTH * 0.65,
    marginRight: 10,
    borderRadius: 10,
  },
});
