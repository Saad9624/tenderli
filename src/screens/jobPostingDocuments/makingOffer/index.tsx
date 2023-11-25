import React from 'react';
import styles from './styles';
import {SafeAreaView, View, Text, ScrollView, Pressable} from 'react-native';
import {images} from '../../../utils';
import {DocumentHeader, ProfileHeader} from '../../../components';
import BreadCrum from '../../../components/breadCrumb';
import {navigate} from '../../../navigation/navigationService';

const MakingOffer = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader showClose heading={'Make an offer'} showBottomBorder />
      {/* <DocumentHeader heading="Make an offer" image={images.close} /> */}
      <ScrollView>
        <View style={styles.row}>
          <View style={styles.box}></View>
          <View style={styles.column}>
            <Text style={styles.offer}>Offer Title</Text>
            <Text style={styles.jobtitle}>
              Looking for an Engineer- Senior Level
            </Text>
            <View style={styles.dateView}>
              <Text style={styles.deadline}>Deadline:</Text>
              <Text style={styles.offer}>01 - 05 Sep</Text>
            </View>
          </View>
        </View>
        <BreadCrum heading="Bidding " />
        <Text style={styles.submit}>Submit Deadline</Text>
        <Text style={styles.date}>01 - 05 Sep</Text>
        <View style={styles.bidview}>
          <Text style={styles.bid}>Write your Bid Price</Text>
          <View style={styles.dollarview}>
            <Text style={styles.dollar}>$ 8.00</Text>
          </View>
        </View>
        <BreadCrum heading="Tender Secure " />
        <View style={styles.secureview}>
          <View style={styles.rowview}>
            <Text style={styles.service}>
              Get information about the Tender Secure service fee.
            </Text>
            <Text style={styles.fees}>Service fee</Text>
          </View>
          <Text style={styles.byclick}>
            By clicking the{' '}
            <Text style={styles.confirmBtn}>Confirm button</Text>, you accept
            your platform's bidding policy
          </Text>
        </View>
      </ScrollView>
      <View style={styles.bottomView}>
        <View>
          <Text style={styles.submit}>Submit Deadline</Text>
          <Text style={styles.date}>01 - 05 Sep</Text>
        </View>
        <Pressable
          onPress={navigate('EnteringNumber')}
          style={styles.offerButton}>
          <Text style={styles.offertext}>Make an offer</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default MakingOffer;
