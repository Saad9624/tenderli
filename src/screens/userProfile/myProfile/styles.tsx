import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  jView: {
    height: 110,
    width: 110,
    backgroundColor: colors.black,
    borderRadius: 55,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 30,
  },
  jtext: {
    fontFamily: fonts.extraBold,
    fontSize: 28,
    color: colors.white,
    marginBottom:15
  },
  info: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.gray3,
    paddingHorizontal: 20,
  },
  shieldimage: {
    height: 40,
    width: 40,
    resizeMode: 'contain',
  },
  verifyView: {
    width: 330,
    height: 87,
    borderColor: colors.box,
    paddingHorizontal: 10,
    paddingVertical: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,

    elevation: 3,
    borderRadius: 8,
    flexDirection: 'row',
    backgroundColor: colors.white,
    alignSelf: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  columnView: {
    flexDirection: 'column',
    paddingHorizontal: 10,
  },
  phone: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.black,
  },
  text: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.gray3,
    lineHeight: 18,
    width: '70%',
  },
  row: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    paddingVertical: 15,
  },
  acountsimage: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.black,
  },
  imageview: {
    height: 20,
    width: 20,
    resizeMode: 'contain',
    tintColor: colors.gray3,
  },
  freeze: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.black,
    paddingLeft: 10,
  },
  frezedelet: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.blue,
    textDecorationLine: 'underline',
  },
  column: {
    flexDirection: 'row',
  },
  delete: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.red,
    textDecorationLine: 'underline',
  },
  add: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.black,
    marginLeft: 5,
  },
  addtab: {
    height: 30,
    width: 77,
    borderColor: colors.white,
    borderRadius: 50,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: colors.white,
    flexDirection: 'row',
    position: 'absolute',
    bottom: 0,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,

    elevation: 3,
  },
  cameraimage: {
    height: 16,
    width: 16,
    resizeMode: 'contain',
  },
  edit: {
    fontFamily: fonts.medium,
    fontSize: 18,
    color: colors.black,
    textDecorationLine: 'underline',
    textAlign: 'right',
    paddingHorizontal: 20,
    marginTop: 20,
  },
});
