import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';
import fontSize from '../../../utils/fontSize';

export default StyleSheet.create({
  header: {
    borderBottomColor: '#DCDCDC',
    borderBottomWidth: 1,
    paddingBottom: 15,
  },
  bidHeader: {
    borderColor: '#ECECEC',
    borderWidth: 1,
    padding: 10,
    borderRadius: 10,
  },
  groupMembers: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
    borderRadius: 20,
    backgroundColor: 'black',
  },
  groupView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    margin: 20,
    marginVertical: 30,
  },
  addContactPerson: {
    color: colors.blue,
    textDecorationLine: 'underline',
    fontFamily: fonts.medium,
    fontSize: fontSize.small,
  },
  bottomView: {
    flexDirection: 'row',
    alignItems: 'center',
    bottom: 40,
    position: 'absolute',
    marginHorizontal: 20,
  },
  clipBtn: {
    borderColor: '#ECECEC',
    borderWidth: 1,
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clipImage: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  inputBox: {
    borderColor: '#ECECEC',
    borderWidth: 1,
    height: 60,
    borderRadius: 45,
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
    marginLeft: 10,
    flexDirection: 'row',
    paddingHorizontal: 20,
  },
  sendImage: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
  },
  inputMsg: {
    fontFamily: fonts.regular,
    color: '#828282',
    fontSize: fontSize.medium,
  },
  container: {
    flex: 1,
  },
});
