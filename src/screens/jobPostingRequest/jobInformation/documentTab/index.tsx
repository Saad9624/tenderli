import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import styles from './styles';
import {BreadCrumb, Line} from '../../../../components';
import {images} from '../../../../utils';
import {Dimensions } from 'react-native';
import Pdf from 'react-native-pdf';


const DocumentTab = ({item}) => {

  const source = {
    uri: 'https://res.cloudinary.com/dgybgzwn9/image/upload/v1759323299/tibnlkaqfymhotgmlkku.pdf', // or local file
    cache: true,
  };
  return (
    <View>
      <BreadCrumb heading={'Uploaded Documents'} />
      <ScrollView style={{paddingStart: 20, paddingVertical: 10}} horizontal>
        {/* {[1, 2, 3].map(res => {
          return (
            <View key={res} style={styles.docView}>
              <Image source={images.docs} style={styles.doc} />
            </View>
          );
        })} */}
        <Pdf
        source={source}
        style={styles.docView}
        onError={(error) => {
          console.log('PDF load error:', error);
        }}
      />
      </ScrollView> 
      


      {/* <ScrollView style={{paddingStart: 20, paddingVertical: 10}} horizontal>
        {[1, 2, 3].map(res => {
          return (
            <View key={res} style={styles.docView}>
              <Image source={images.docs} style={styles.doc} />
            </View>
          );
        })}
      </ScrollView> */}
      <Line style={styles.line} />
      <BreadCrumb heading={'Specifications'} />

      {/* <ScrollView style={{paddingStart: 20, paddingVertical: 10}} horizontal>
        {[1, 2, 3].map(res => {
          return (
            <View key={res} style={styles.docView}>
              <Image source={images.docs} style={styles.doc} />
            </View>
          );
        })}
      </ScrollView> */}
      <Line style={styles.line} />
    </View>
  );
};

export default DocumentTab;
