import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  userView: {
  justifyContent:'space-between',
    flexDirection: 'row',
    paddingHorizontal: 20,
    borderTopColor: colors.borderGray,
    borderTopWidth: 1,
    paddingVertical: 20,
  },
  userimage: {
    height: 36,
    width: 36,
    resizeMode: 'contain',
  },
  username: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.darkgrey,
    marginRight: 5,
  },
  userdesignation: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.black,
  },
  ceetext: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.blue,
  },
  conectimage: {
    height: 16,
    width: 16,
    resizeMode: 'contain',
  },
  conecttext: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.blue,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  levelview: {
    height: 14,
    width: 53,
    borderWidth: 1,
    borderColor: colors.yellow,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  level: {
    fontFamily: fonts.medium,
    fontSize: 8,
    color: colors.yellow,
  },
  description: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.black,
    textAlign: 'justify',
    paddingHorizontal: 20,
    lineHeight: 20,
  },
  languagetext: {
    fontFamily: fonts.light,
    fontSize: 8,
    color: colors.gray,
    paddingLeft: 5,
  },
  language: {
    height: 14,
    width: 14,
    resizeMode: 'contain',
  },
  languageview: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingVertical: 10,
  },
  commentView: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    flex: 1,
  },
  workplaceimage: {
    height: 280,
    width: 340,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  likeview: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  liketext: {
    fontFamily: fonts.light,
    fontSize: 11,
    color: colors.gray7,
  },
  dotimage: {
    height: 5,
    width: 5,
    resizeMode: 'contain',
    margin: 5,
  },
  likeimage: {
    height: 15,
    width: 16,
    resizeMode: 'contain',
  },
  like: {
    fontFamily: fonts.light,
    fontSize: 14,
    color: colors.blue,
    paddingLeft: 5,
  },
});
