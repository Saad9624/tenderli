import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  searchBar: {
    height: 59,
    width: '80%',
    borderRadius:30,
    borderColor: colors.borderGray,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,

    elevation: 4,
    backgroundColor: colors.white,
    margin: 5,
    flexDirection:'row'
  },
  searchView: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    paddingTop: 20,
  },

  maintext: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.darkgrey,
  },
  subtext: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.lightgrey,
  },
  searchimage: {
    height: 18,
    width: 18,
    resizeMode: 'contain',
  },
  messagecicle: {
    height: 39,
    width: 39,
    resizeMode: 'contain',
  },
});
