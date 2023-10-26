import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
  jobrequestView: {
    height: 67,
    width: '90%',
    borderRadius: 12,
    borderColor: colors.jobrequest,
    borderWidth: 1,
    alignSelf: 'center',
    marginTop: 20,
    justifyContent:'space-between',
    flexDirection:'row',
    alignItems:'center',
    paddingHorizontal:20
  },
  jobrequesttext: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.gray1,
    lineHeight:19
  },
  subtext: {
    fontFamily: fonts.semiBold,
    fontSize: 10,
    color: colors.gray3,
  },
  categorytext: {
    fontFamily: fonts.medium,
    fontSize: 10,
    color: colors.gray1,
    margin:5
  },
  categoryView: {
    height: 34,
    width: 127,
    borderRadius: 40,
    borderColor: colors.category,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.category,
    flexDirection:'row'
  },
  arrowimage:{
    height:4,
    width:9,
    resizeMode:'contain'
  }
});
