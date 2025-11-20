import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../utils';
import fontSize from '../../../utils/fontSize';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  rectangle: {
    height: 150,
    width: '100%',
    resizeMode: 'contain',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    flex: 1,
  },

  camera: {
    height: 20,
    width: 20,
    resizeMode: 'contain',
    tintColor: colors.blue,
  },
  text: {
    fontFamily: fonts.light,
    fontSize: 11,
    color: colors.black,
    marginBottom: 30,
  },
  bottomtext: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  tendertext: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.black,
  },
  onoff: {
    height: 26,
    width: 40,
    resizeMode: 'contain',
    margin: 5,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  rowLocation: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowView: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    width: '100%',
    alignSelf: 'center',
  },
  addtext: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.blue,
    margin: 5,
  },
  locationtext: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.blue,
    textDecorationLine: 'underline',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },

  descriptionbox: {
    height: 100,
    width: '90%',
    borderWidth: 1,
    borderColor: colors.category,
    borderRadius: 4,
    paddingHorizontal: 15,
    alignSelf: 'center',
    paddingVertical: 10,
  },
  details: {
    fontFamily: fonts.bold,
    fontSize: 12,
    color: colors.gray3,
    lineHeight: 20,
  },
  description: {
    fontFamily: fonts.bold,
    fontSize: 12,
    color: colors.black,
    paddingBottom: 10,
    paddingLeft: 20,
    paddingVertical: 10,
  },
  botomtext: {
    fontFamily: fonts.bold,
    fontSize: 10,
    color: colors.gray3,
  },
  rowview: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  boxview: {
    height: 195,
    width: '90%',
    borderColor: colors.box,
    borderRadius: 8,
    borderWidth: 1,
    alignSelf: 'center',
    marginTop: 20,
  },
  textview: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  acounttext: {
    fontFamily: fonts.medium,
    fontSize: fontSize.medium,
    color: colors.gray,
    lineHeight: 30,
  },
  galleryImage: {
    flex: 1,
  },
  imageView: {
    height: 200,
    borderRadius:10,
    flex:1,
    overflow:'hidden'
  },
  gallery: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal:20,
    marginVertical:20,
    height: 195,
    width: '90%',
    borderColor: colors.box,
    borderRadius: 8,
    borderWidth:1,
    
  }
});
