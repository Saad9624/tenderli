import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';
import fontSize from '../../../utils/fontSize';

export default StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
  },
  addImageView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: '#ECECEC',
    paddingVertical: 30,
    marginRight: 5,
  },
  addView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    borderColor: '#ECECEC',
    paddingVertical: 30,
    borderWidth: 1,
    marginLeft: 5,
  },
  addImage: {
    color: colors.blue,
    textDecorationLine: 'underline',
    fontSize: fontSize.medium,
    fontFamily: fonts.medium,
    marginTop: 5,
  },
  add: {
    color: '#828282',
    fontSize: fontSize.medium,
    fontFamily: fonts.light,
    marginTop: 5,
  },
  gallery: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
  },
  plus: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
  },
  notes: {
    backgroundColor: '#E3E7F5',
    marginVertical: 25,
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  notesText: {
    fontSize: fontSize.small,
    lineHeight: 22,
    fontFamily: fonts.medium,
    color: 'black',
  },
  addOwnerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    borderColor: colors.blue,
    borderWidth: 1,
    borderRadius: 30,
    width: 150,
    justifyContent: 'center',
    height: 40,
  },
  addOwner: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
    marginRight: 10,
  },
  ownerText: {
    color: colors.blue,
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
  },
});
