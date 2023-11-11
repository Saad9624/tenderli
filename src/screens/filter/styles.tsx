import {StyleSheet} from 'react-native';
import {fonts} from '../../utils';
import fontSize from '../../utils/fontSize';
import {HEIGHT, WIDTH} from '../../utils/contants';

export default StyleSheet.create({
  dropDown: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#DCDCDC',
    borderWidth: 1,
    marginRight: 10,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  tabText: {
    paddingRight: 5,
    fontFamily: fonts.regular,
    color: 'black',
    fontSize: fontSize.small,
  },
  tabView: {
    padding: 20,
    borderBottomColor: '#ECECEC',
    borderBottomWidth: 1,
    paddingVertical: 30,
  },
  filterView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginVertical: 15,
  },
  filterText: {
    fontSize: fontSize.large,
    color: 'black',
    fontFamily: fonts.semiBold,
  },
  arrow: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
    transform: [{rotate: '270deg'}],
  },
  jobImage: {
    width: '90%',
    height: '85%',
    resizeMode: 'stretch',
    borderRadius: 20,
  },

  jobRequest: {
    color: 'black',
    fontFamily: fonts.bold,
    fontSize: fontSize.medium,
    marginTop: 10,
    marginRight: 10,
  },
  jobLoc: {
    color: 'black',
    fontFamily: fonts.light,
    fontSize: fontSize.small,
    marginTop: 2,
  },
  jobItem: {
    width: WIDTH * 0.35,
    height: HEIGHT * 0.24,
    marginRight: 10,
  },
  jobView: {
    padding: 20,
  },
});
