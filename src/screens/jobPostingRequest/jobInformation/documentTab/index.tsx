import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import styles from './styles';
import {BreadCrumb, Line} from '../../../../components';
import {images} from '../../../../utils';

const DocumentTab = () => {
  return (
    <View>
      <BreadCrumb heading={'Contract Agreement'} />
      <ScrollView style={{paddingStart: 20, paddingVertical: 10}} horizontal>
        {[1, 2, 3].map(res => {
          return (
            <View key={res} style={styles.docView}>
              <Image source={images.docs} style={styles.doc} />
            </View>
          );
        })}
      </ScrollView>
      <Line style={styles.line} />
      <BreadCrumb heading={'Specifications'} />

      <ScrollView style={{paddingStart: 20, paddingVertical: 10}} horizontal>
        {[1, 2, 3].map(res => {
          return (
            <View key={res} style={styles.docView}>
              <Image source={images.docs} style={styles.doc} />
            </View>
          );
        })}
      </ScrollView>
      <Line style={styles.line} />
    </View>
  );
};

export default DocumentTab;
