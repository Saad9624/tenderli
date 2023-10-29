import React from 'react';
import styles from './styles';
import {SafeAreaView} from 'react-native';
import {images} from '../../../utils';
import DocumentHeader from '../../../components/documentsHeader';

const TenderSecure = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <DocumentHeader heading="Tender Secure" image={images.close} />
    </SafeAreaView>
  );
};

export default TenderSecure;
