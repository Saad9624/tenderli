import {View, Text, Image, Pressable} from 'react-native';
import React from 'react';
import styles from './styles';
import {navigate} from '../../navigation/navigationService';

const MyJobITem = ({item, isOffer}) => {
  return (
    <Pressable
      onPress={navigate(isOffer ? 'OfferDetail' : 'JobDetail')}
      style={styles.jobItemContainer}>
      <Image source={item} style={styles.jobImage} />
      <View style={styles.detailSection}>
        <Text style={styles.jobName}>Looking fo Account Manager</Text>
        <Text style={styles.jobDesc}>
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry.
        </Text>

        <View style={styles.detailView}>
          <View style={styles.detail}>
            <Text style={styles.h1}>Location</Text>
            <Text style={styles.h2}>Dubai, UAE</Text>
          </View>
          {!isOffer && (
            <View style={styles.detail}>
              <Text style={styles.h1}>Total Bids</Text>
              <Text style={styles.h2}>23</Text>
            </View>
          )}
          <View style={styles.detail}>
            <Text style={styles.h1}>Last Date </Text>
            <Text style={styles.h2}>10-15 Sep,23 </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

export default MyJobITem;
