import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import BreadCrum from '../breadCrumb';
import {colors, fonts} from '../../utils';
import Button from '../button';

const TenderSecureView = () => {
  return (
    <View style={styles.container}>
      <BreadCrum heading={'Tender Secure'} />
      <Text style={styles.detail}>
        Advertiser prefers to run their business process with “Tender Secure”.
      </Text>

      <Button
      
        textColor={colors.blue}
        text={'Get Information'}
        style={styles.getInfo}
      />
    </View>
  );
};

export default TenderSecureView;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#EFEFEF',
    marginTop: 10,
  },
  detail: {
    paddingHorizontal: 20,
    color: '#717171',
    fontFamily: fonts.light,
    lineHeight: 24,
  },
  getInfo: {
    backgroundColor: 'white',
    borderColor: colors.blue,
    marginVertical: 20,
  },
});
