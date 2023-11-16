import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';
import fontSize from '../../../utils/fontSize';


export default StyleSheet.create({   
   pageview: {
      backgroundColor: colors.white,
      marginTop:20
    },
  
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 30,
      paddingVertical: 20,
      justifyContent: 'space-between',
    },
    compltetext: {
      fontFamily: fonts.semiBold,
      fontSize: fontSize.large,
      color: colors.blue,
    },
    upcomingtext: {
      fontFamily: fonts.semiBold,
      fontSize: fontSize.large,
      color: colors.black,
    },
    notrans: {
      fontFamily: fonts.medium,
      fontSize: fontSize.medium,
      color: colors.gray3,
      paddingHorizontal: 20,
      paddingVertical: 10,
    },
    linegrey: {
      width: "90%",
      height: 3,
      backgroundColor: colors.box,
      alignSelf:'center'
    
    },
    blueline: {
      width: '50%',
      backgroundColor: colors.blue,
      height: 3,
    },
    borderView: {
      height: 120,
      width: 330,
      borderColor: colors.jobrequest,
      borderWidth: 1,
      borderRadius: 15,
      alignSelf: 'center',
      paddingHorizontal: 20,
      margin: 10,
    },
    date: {
      color: colors.black,
      fontFamily: fonts.semiBold,
      fontSize: fontSize.large,
    },
    rates: {
      color: colors.blue,
      fontFamily: fonts.bold,
      fontSize: fontSize.large,
    },
    rent: {
      color: colors.lightgrey,
      fontFamily: fonts.medium,
      fontSize: fontSize.medium,
      paddingVertical: 5,
    },
    location: {
      color: colors.black,
      fontFamily: fonts.medium,
      fontSize: fontSize.medium,
    },
    image: {
      height: 49,
      width: 69,
      resizeMode: 'contain',
    },
  });