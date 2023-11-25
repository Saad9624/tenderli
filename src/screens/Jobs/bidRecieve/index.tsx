import {View, Text, SafeAreaView, Image, Pressable} from 'react-native';
import React, {useState} from 'react';
import styles from './styles';
import {BreadCrumb, HeaderSection, ProfileHeader} from '../../../components';
import {BidsItem, MyJobItem} from '../../../listItems';
import {colors, images} from '../../../utils';
import Modal from 'react-native-modal';
import {BottomSheet} from '../../../common';
import {globalContainer} from '../../../utils/contants';

const MyJobs = () => {
  const [visiblity, setVisibility] = useState(false);
  const [sortDate, setSortDate] = useState('Current to Oldest Date');
  const [sortPrice, setSortPrice] = useState('Highest to lowest');

  const toggleModal = () => setVisibility(!visiblity);

  return (
    <SafeAreaView style={globalContainer}>
      <ProfileHeader heading={'Bid Recieved'} />

      <BidHeader />
      <View style={styles.actionView}>
        <BreadCrumb h2 style={styles.recieved} heading={'Bid Recieved (13) '} />
        <Pressable onPress={toggleModal} style={styles.actionBtn}>
          <Image source={images.sort} style={styles.actionImage} />
          <Text style={styles.actionText}>Sort</Text>
        </Pressable>
      </View>
      {[1, 2, 3].map(res => {
        return <BidsItem key={res} />;
      })}
      <BottomSheet
        heading="Sort by"
        visiblity={visiblity}
        setVisibility={toggleModal}
        children={
          <View style={styles.modalView}>
            <Text style={styles.sortHeading}>Sort by Date</Text>
            <View style={styles.btnRow}>
              {['Current to Oldest Date', 'Old to latest Date'].map(res => {
                return (
                  <Pressable
                    onPress={() => setSortDate(res)}
                    style={[
                      styles.sortDateBtn,
                      {
                        borderColor: sortDate == res ? colors.blue : '#ECECEC',
                      },
                    ]}>
                    <Text
                      style={[
                        styles.btnText,
                        {
                          color: sortDate == res ? colors.blue : '#828282',
                        },
                      ]}>
                      Current to Oldest Date
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            <Text style={styles.sortHeading}>Sort by Bid Price</Text>
            <View style={styles.btnRow}>
              {['Highest to lowest', 'Lowest to highest'].map(res => {
                return (
                  <Pressable
                    onPress={() => setSortPrice(res)}
                    style={[
                      styles.sortDateBtn,
                      {
                        borderColor: sortPrice == res ? colors.blue : '#ECECEC',
                      },
                    ]}>
                    <Text
                      style={[
                        styles.btnText,
                        {
                          color: sortPrice == res ? colors.blue : '#828282',
                        },
                      ]}>
                      Current to Oldest Date
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default MyJobs;

export const BidHeader = ({style, showPrice, inProgress}) => {
  return (
    <View style={[styles.jobItemContainer, style]}>
      <Image source={images.myJob} style={styles.jobImage} />
      <View style={styles.detailSection}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
          }}>
          <Text style={styles.jobName}>Looking fo Account Manager</Text>
          {showPrice && <Text style={styles.price}>$ 44.56</Text>}
        </View>
        <Text style={styles.jobDesc}>
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry.
        </Text>
        {inProgress && (
          <Pressable style={styles.progressBtn}>
            <Text style={styles.progressText}>In Progress</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
};
