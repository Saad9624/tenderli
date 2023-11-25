import React from 'react';
import {Image, SafeAreaView, ScrollView, Text, View} from 'react-native';
import {NewInput} from '../../../../common';
import {images} from '../../../../utils';
import styles from './styles';

const ProvidingExperience = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ScrollView style={{marginBottom: 60}}>
        <View style={styles.layoutview}>
          <View style={styles.layout}>
            <Image style={styles.layoutimage} source={images.layout} />
          </View>
          <Text style={styles.add}>Add image or video</Text>
        </View>

        <NewInput
          header={'Service Title'}
          placeHolder={'Add your service title '}
        />
        <NewInput
          header={'Service Category'}
          placeHolder={'Select service category '}
        />
        <NewInput
          isLarge
          multiline
          maxWords
          header={'Description'}
          placeHolder={'Add description '}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProvidingExperience;
