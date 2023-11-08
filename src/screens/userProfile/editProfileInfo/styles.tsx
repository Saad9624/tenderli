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
    paddingBottom: 10,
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
