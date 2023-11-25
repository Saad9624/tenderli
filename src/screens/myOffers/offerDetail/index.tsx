import React, {useState} from 'react';
import {Image, Pressable, SafeAreaView, Text, View} from 'react-native';
import {BottomSheet} from '../../../common';
import {BreadCrumb, Button, ProfileHeader} from '../../../components';
import {colors, images} from '../../../utils';
import {globalContainer} from '../../../utils/contants';
import styles from './styles';

const MyJobs = () => {
  const [visiblity, setVisibility] = useState(false);
  const toggleModal = () => setVisibility(!visiblity);

  return (
    <SafeAreaView style={globalContainer}>
      <ProfileHeader />
      <BreadCrumb heading={'My Offers'} />
      <View style={styles.actionView}>
        <Pressable onPress={toggleModal} style={styles.actionBtn}>
          <Image source={images.publish} style={styles.actionImage} />
          <Text style={styles.actionText}>Published</Text>
        </Pressable>

        <Pressable onPress={toggleModal} style={styles.actionBtn}>
          <Image source={images.delete} style={styles.actionImage} />
          <Text style={styles.actionText}>Delete</Text>
        </Pressable>
      </View>
      <View style={styles.jobItemContainer}>
        <Image source={images.myJob} style={styles.jobImage} />
        <View style={styles.detailSection}>
          <View style={styles.headerSection}>
            <View style={{flex: 1, paddingRight: 30}}>
              <Text style={styles.jobName}>Looking fo Account Manager</Text>
              <Text style={styles.jobDesc}>
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry.
              </Text>
            </View>
          </View>

          <View style={styles.detailView}>
            <View style={styles.detail}>
              <Text style={styles.h2}>Location</Text>
              <Text style={styles.h1}>Dubai, UAE</Text>
            </View>
            <View style={styles.detail}>
              <Text style={styles.h2}>Last Date</Text>
              <Text style={styles.h1}>10-15 Sep,23</Text>
            </View>
          </View>
        </View>
      </View>
      <View style={{flexDirection: 'row', marginHorizontal: 20}}>
        <Button
          textColor={'white'}
          text={'View Job Posting'}
          style={[styles.btn, {backgroundColor: colors.blue}]}
        />
        <Button
          textColor={'white'}
          text={'Change Bid Price'}
          style={styles.btn}
        />
      </View>

      <BottomSheet
        heading="Delete Offer"
        visiblity={visiblity}
        setVisibility={toggleModal}
        children={
          <View style={styles.modalView}>
            <View>
              <Image source={images.delete} style={styles.image} />
            </View>
            <Text style={styles.sortHeading}>
              Are you sure you want to delete this offer?
            </Text>

            <View style={styles.row}>
              <Pressable onPress={toggleModal} style={styles.actionBottomBtn}>
                <Text style={styles.actionTextBtn}>Cancel</Text>
              </Pressable>
              <View style={{paddingHorizontal: 20}} />
              <Pressable
                onPress={toggleModal}
                style={[
                  styles.actionBottomBtn,
                  {backgroundColor: colors.blue, borderColor: 'transparent'},
                ]}>
                <Text style={[styles.actionTextBtn, {color: 'white'}]}>
                  Yes
                </Text>
              </Pressable>
            </View>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default MyJobs;
