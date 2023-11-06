import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';
import {WIDTH} from '../../../utils/contants';
import fontSize from '../../../utils/fontSize';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  shareSheet: {
    backgroundColor: 'white',
    // height: Platform.OS == 'android' ? HEIGHT / 2.2 : HEIGHT / 2.5,
    width: WIDTH / 1.1,
    borderRadius: 20,
    paddingHorizontal: 0,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    paddingTop: 10,
  },
  copyUrl: {
    fontFamily: fonts.regular,
    fontSize: fontSize.medium,
    color: '#4F4F4F',
    paddingVertical: 10,
    lineHeight: 30,
    paddingHorizontal: 20,
    marginTop: 20,
  },
  dock: {
    height: 5,
    width: 70,
    borderRadius: 50,
    alignSelf: 'center',
    backgroundColor: '#8489FC',
  },
  line: {
    backgroundColor: 'black',
    width: '100%',
    height: 1,
    opacity: 0.2,
  },
  image: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  shareOpt: {
    marginVertical: 10,
    alignItems: 'center',
    marginHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 15,
  },
  view: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  subCatContainer: {
    borderBottomColor: '#D9D9D9',
    borderBottomWidth: 1,
    paddingVertical: 15,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: 20,
    width: '100%',
  },
  helpCircle: {
    width: 15,
    height: 15,
    resizeMode: 'contain',
  },
  category: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
  },
  closeBtn: {
    position: 'absolute',
    left: 20,
  },
});
