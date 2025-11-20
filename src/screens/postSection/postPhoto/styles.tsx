import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';
import fontSize from '../../../utils/fontSize';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  text: {
    fontFamily: fonts.semiBold,
    fontSize: 15,
    color: colors.black,
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  camp: {
    height: 180,
    width: '90%',
    resizeMode: 'stretch',
    alignSelf: 'center',
  },
  postView: {
    height: 60,
    width: 60,
    borderColor: colors.box,
    borderWidth: 1,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageview: {
    height: 25,
    width: 25,
    resizeMode: 'contain',
  },

  post: {
    alignItems: 'center',
    paddingTop: 40,
    width: '32.3%',
    marginRight: 5,
    marginBottom: 5,
    flex: 1,
  },
  itemtext: {
    fontFamily: fonts.medium,
    fontSize: fontSize.medium,
    color: colors.black,
    marginTop: 8,
  },
  categoryview: {
    height: 100,
    width: '45%',
    paddingHorizontal: 20,
    borderColor: colors.box,
    borderRadius: 10,
    borderWidth: 1,
    margin: 8,
    justifyContent: 'center',
    marginTop: 30,
    alignItems: 'flex-start',
  },
  imageView: {
    height: 35,
    width: 35,
    resizeMode: 'contain',
    tintColor: colors.blue,
  },
  categryText: {
    fontFamily: fonts.regular,
    fontSize: fontSize.medium,
    color: colors.black,
    width: '110%',
    marginTop: 8,
  },
  row: {
    flexDirection: 'row',
    paddingHorizontal: 10,
  },
  categroies: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    width: '90%',
    paddingTop: 20,
    borderBottomColor: colors.jobrequest,
    borderBottomWidth: 1,
    alignSelf: 'center',
  },
  arrowdown: {
    height: 16,
    width: 16,
    resizeMode: 'contain',
    tintColor: colors.gray1,
  },
  sub: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.large,
    color: colors.black,
    paddingVertical: 10,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  subCategoryRow: {
    marginVertical: 6,
    marginLeft:10
  },
  subCategoryText: {
    fontSize: 14,
    color: 'gray',
  },
});
