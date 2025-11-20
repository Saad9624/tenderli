import {View, Text, Image, Pressable} from 'react-native';
import React from 'react';
import styles from './styles';
import {navigate} from '../../navigation/navigationService';

const ServiceItem = ({item, name, isOffer, image, price}) => {
  return (
    <Pressable
      //   onPress={navigate(isOffer ? 'OfferDetail' : 'JobDetail')}
      style={styles.jobItemContainer}>
      <Image source={image ? {uri: image} : item} style={styles.jobImage} />
      <View style={styles.detailSection}>
        <Text style={styles.jobName}>{name}</Text>
        <Text style={styles.jobDesc}>$ {price}</Text>
      </View>
    </Pressable>
  );
};

export default ServiceItem;
