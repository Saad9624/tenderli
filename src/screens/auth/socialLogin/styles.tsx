import {StyleSheet} from 'react-native';
import { colors, fonts } from '../../../utils';

export default StyleSheet.create({
    pageView:{
        backgroundColor:colors.white,
        flex:1
    },
    termsView:{
   flexDirection:'row',
   paddingHorizontal:20,
   paddingVertical:20,

    },
    agreetext:{
        fontFamily:fonts.light,
        fontSize:12,
        color:colors.lightgrey
    },
    termstext:{
        fontFamily:fonts.light,
        fontSize:12,
        color:colors.blue
    }
})