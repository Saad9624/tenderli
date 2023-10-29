import React from 'react';
import styles from './styles';
import {SafeAreaView, Image, Text} from 'react-native';
import {images} from '../../../utils';
import {DocumentHeader} from '../../../components';

const OfferSent = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <DocumentHeader image={images.arrowright} />
      <Image style={styles.tenderlylogo} source={images.tLogo}></Image>
      <Text style={styles.offer}>Offer Sent</Text>
      <Text style={styles.offersend}>
        Your offer has been sent to the business owner.
      </Text>
    </SafeAreaView>
  );
};

export default OfferSent;
