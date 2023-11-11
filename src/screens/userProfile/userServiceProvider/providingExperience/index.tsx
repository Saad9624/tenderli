import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, View, Image, ScrollView} from 'react-native';
import {ProfileHeader, UserBottomTab} from '../../../../components';
import StepCount from '../../../../components/stepCount';
import {colors, images} from '../../../../utils';
import {NewInput} from '../../../../common';

const ProvidingExperience = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ScrollView>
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
