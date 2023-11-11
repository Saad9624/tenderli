import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  searchBar: {
    height: 60,
    borderRadius: 30,
    borderColor: colors.borderGray,
    paddingHorizontal: 25,
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
    backgroundColor: colors.white,
    flexDirection: 'row',
    marginRight: 5,
    flex: 2,
  },
  searchView: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    paddingTop: 20,
    marginHorizontal: 20,
  },

  maintext: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
    color: colors.darkgrey,
  },
  subtext: {
    fontFamily: fonts.light,
    fontSize: 12,
    color: colors.lightgrey,
    paddingTop: 2,
  },
  searchimage: {
    height: 18,
    width: 18,
    resizeMode: 'contain',
  },
  messagecicle: {
    height: 35,
    width: 35,
    resizeMode: 'contain',
  },
  filterImage: {
    height: 25,
    width: 25,
    resizeMode: 'contain',
  },
  filterBtn: {
    flex: 0.4,
    borderColor: '#ECECEC',
    borderWidth: 1,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 200,
    marginLeft: 10,
  },
});
