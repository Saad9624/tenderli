import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  searchbar: {
    height: 58,
    width: '90%',
    borderColor: colors.jobrequest,
    borderRadius: 28,
    alignSelf: 'center',
    borderWidth: 1,
    backgroundColor: colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,

    elevation: 1,
  },
  searchimage: {
    height: 18,
    width: 18,
    resizeMode: 'contain',
  },
  search: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.darkgrey,
    margin: 10,
  },
  row: {
    flexDirection: 'row',
    width: '100%',
    borderTopColor: colors.category,
    borderTopWidth: 1,
    alignSelf: 'center',
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 5,
    paddingVertical: 10,
  },
  userimage: {
    height: 47,
    width: 47,
    resizeMode: 'contain',
  },
  username: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.darkgrey,
    marginRight: 5,
  },
  company: {
    fontFamily: fonts.light,
    fontSize: 12,
    color: colors.black,
    paddingLeft: 10,
    marginTop: 3,
  },
  addtext: {
    fontFamily: fonts.bold,
    fontSize: 12,
    color: colors.blue,
  },
  column: {
    flexDirection: 'column',
  },
  leveltext: {
    fontFamily: fonts.medium,
    fontSize: 8,
    color: colors.black,
  },
  levelbar: {
    height: 14,
    width: 53,
    borderColor: colors.black,
    borderWidth: 1,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rowView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nameview: {flexDirection: 'row', alignItems: 'center', paddingLeft: 10},

  addacountHeader: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    paddingVertical: 20,
    alignItems: 'center',
  },
  close: {
    height: 16,
    width: 16,
    resizeMode: 'contain',
  },
  addText: {
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.black,
  },
});
