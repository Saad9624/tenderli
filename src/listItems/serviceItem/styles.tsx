import {StyleSheet} from 'react-native';
import fontSize from '../../utils/fontSize';
import {colors, fonts} from '../../utils';
import {normalize} from '../../utils/contants';

export default StyleSheet.create({
  jobItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#ECECEC',
    borderWidth: 1,
    marginHorizontal: 20,
    borderRadius: 10,
    marginVertical: 10,
  },
  jobImage: {
    backgroundColor: '#f5f5f5',
    width: '30%',
    height: '90%',
    margin: 5,
    borderRadius: 10,
  },
  detailView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 15,
    marginVertical: 10,
  },
  h1: {
    fontSize: fontSize.mini,
    color: 'black',
    fontFamily: fonts.semiBold,
  },
  h2: {
    fontSize: normalize(9),
    color: '#828282',
    fontFamily: fonts.semiBold,
    textDecorationLine: 'underline',
    marginTop: 2,
  },
  detailSection: {
    paddingLeft: 10,
    width: '66%',
    marginVertical: 10,
  },
  jobName: {
    fontSize: fontSize.small,
    color: 'black',
    fontFamily: fonts.semiBold,
  },
  jobDesc: {
    fontSize: fontSize.large,
    color: colors.blue,
    fontFamily: fonts.bold,
    marginTop: 25,
    lineHeight: 18,
    textDecorationLine: 'underline',
  },
  detail: {},
});
