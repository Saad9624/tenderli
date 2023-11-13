import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';
import fontSize from '../../../utils/fontSize';

export default StyleSheet.create({
    pageView: {
        backgroundColor: colors.white,
        flex: 1,
      },
    carddetailbox: {
        height: 65,
        width: 330,
        borderColor: colors.box,
        borderWidth: 1,
        borderRadius: 8,
        alignSelf: 'center',
        marginTop: 20,
        paddingHorizontal: 20,
        padding: 8,
      },
      cardtext: {
        fontFamily: fonts.medium,
        fontSize: fontSize.small,
        color: colors.black,
      },
      numbers: {
        fontFamily: fonts.medium,
        fontSize: fontSize.large,
        color: colors.lightgrey,
      },
      expiration: {
        fontFamily: fonts.medium,
        fontSize: fontSize.small,
        color: colors.black,
      },
      userExp: {
        height: 65,
        width: 160,
        borderColor: colors.box,
        borderWidth: 1,
        borderRadius: 8,
        margin: 5,
        justifyContent: 'center',
        paddingHorizontal: 20,
      },
      cancel: {
        fontFamily: fonts.bold,
        fontSize: fontSize.large,
        color: colors.black,
      },
      donebtn: {
        height: 50,
        width: 110,
        backgroundColor: colors.lightBlack,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
      },
      row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingTop: 40,
        paddingHorizontal: 20,
        alignItems: 'center',
      },
      done: {
        fontFamily: fonts.bold,
        fontSize: fontSize.large,
        color: colors.white,
      },

})