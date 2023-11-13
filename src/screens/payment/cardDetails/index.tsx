import React, {useState} from 'react';
import styles from './styles';
import {SafeAreaView, Text, View, Image, Pressable} from 'react-native';
import {
  PaymentBottomBar,
  PaymentTitle,
  ProfileHeader,
} from '../../../components';
import {images} from '../../../utils';
import {BottomSheet} from '../../../common';

const CardDetials = () => {
  const [visiblity, setVisibility] = useState(false);
  const toggleModal = () => setVisibility(!visiblity);

  return (
    <SafeAreaView style={styles.pageView}>
<View>
      <View style={styles.carddetailbox}>
        <Text style={styles.cardtext}>Card Number</Text>
        <Text style={styles.numbers}>0000 0000 0000 000</Text>
      </View>
      <View style={{flexDirection: 'row', marginTop: 10}}>
        <View style={styles.userExp}>
          <Text style={styles.cardtext}>Expiration</Text>
          <Text style={styles.numbers}>MM/YY</Text>
        </View>
        <View style={styles.userExp}>
          <Text style={styles.cardtext}>CVV</Text>
          <Text style={styles.numbers}>123</Text>
        </View>
      </View>
      <View style={styles.carddetailbox}>
        <Text style={styles.cardtext}>Post Code</Text>
        <Text style={styles.numbers}>Enter Code</Text>
      </View>
      <View style={styles.carddetailbox}>
        <Text style={styles.cardtext}>Country / region</Text>
        <Text style={styles.numbers}>Pakistan</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.cancel}>Cancel</Text>
        <View style={styles.donebtn}>
          <Text style={styles.done}>Done</Text>
        </View>
      </View>
    </View>

    </SafeAreaView>
      );
    };
    
    export default CardDetials;