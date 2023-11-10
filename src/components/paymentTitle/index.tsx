import React from 'react';
import {View, Text} from 'react-native';
import styles from './styles';

const PaymentTitle = ({title,subTitle}) => {
  return (
    <View>
        <Text style={styles.titletext}>{title}</Text>
           {subTitle && <Text style={styles.detailtext}>
     {subTitle}
    </Text>}
    </View>
 
    );
};

export default PaymentTitle;