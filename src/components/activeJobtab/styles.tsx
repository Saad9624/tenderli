import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../utils';

export default StyleSheet.create({
    tabview:{
        width:'95%',
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:colors.white,
        height:90,
        borderRadius:20
    },
    imageview:{
        height:24,
        width:24,
        resizeMode:'contain'
    },
    text:{
fontFamily:fonts.bold,
fontSize:16,
color:colors.black
    }

})