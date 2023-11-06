import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, TextInput, View} from 'react-native';
import {colors, images} from '../../../utils';
import {Button, DocumentHeader} from '../../../components';

const ConfirmNumber = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <DocumentHeader heading="Confirm your number" image={images.close} />
      <Text style={styles.enter}>
        Enter the code we sent over SMS to your this number 0123 4567 .
      </Text>
      <View style={styles.numberbox}>
        <TextInput placeholder="- - - -" />
      </View>
      <View style={styles.row}>
        <Text style={styles.didntsend}>Didn’t get an SMS? </Text>
        <Text style={styles.sendagain}>Send again</Text>
      </View>
      <Button
        text="Continue"
        textColor={colors.white}
        backgroundColor={colors.jobrequest}
        borderColor={colors.jobrequest}
      />
    </SafeAreaView>
  );
};

export default ConfirmNumber;
