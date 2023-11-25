import {
  View,
  Text,
  SafeAreaView,
  Image,
  Pressable,
  ScrollView,
} from 'react-native';
import React, {useState} from 'react';
import styles from './styles';
import {BreadCrumb, HeaderSection, ProfileHeader} from '../../../components';
import {MyJobItem} from '../../../listItems';
import {colors, images} from '../../../utils';
import {BottomSheet} from '../../../common';
import {globalContainer} from '../../../utils/contants';
import {navigate} from '../../../navigation/navigationService';

const MyJobs = () => {
  const [visiblity, setVisibility] = useState(false);
  const toggleModal = () => setVisibility(!visiblity);

  return (
    <SafeAreaView style={globalContainer}>
      <ProfileHeader onEditRoute="EditJob" isEdit heading={'My Job Posting'} />
      <ScrollView>
        <View style={styles.actionView}>
          <Pressable onPress={toggleModal} style={styles.actionBtn}>
            <Image source={images.publish} style={styles.actionImage} />
            <Text style={styles.actionText}>Published</Text>
          </Pressable>

          <Pressable style={styles.actionBtn}>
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
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry.
                </Text>
              </View>
              <Pressable
                onPress={navigate('BidRecieve')}
                style={styles.bidsBtn}>
                <Text style={styles.bidText}>Bids</Text>
              </Pressable>
            </View>

            <View style={styles.detailView}>
              <View style={styles.detail}>
                <Text style={styles.h2}>Dubai, UAE</Text>
                <Text style={styles.h1}>Location</Text>
              </View>
              <View
                style={[
                  styles.detail,
                  {
                    alignItems: 'center',
                    borderColor: '#ECECEC',
                    borderWidth: 1,
                    paddingHorizontal: 22,
                    borderTopWidth: 0,
                    borderBottomWidth: 0,
                  },
                ]}>
                <Text style={styles.h2}>23</Text>
                <Text style={styles.h1}>Bids Received</Text>
              </View>
              <View style={styles.detail}>
                <Text style={styles.h2}>10-15 Sep,23 </Text>
                <Text style={styles.h1}>Last Date </Text>
              </View>
            </View>
          </View>

          <BreadCrumb heading={'Job Description'} style={styles.breadCrumb} />
          <Text style={styles.desc}>
            There are many variations of passages of Lorem Ipsum available, but
            the majority have suffered alteration in some form, by injected
            humour, or randomised words which don't look even slightly
            believable. If you are going to use a passage of Lorem Ipsum, you
            need to be sure there isn't anything embarrassing hidden in the
            middle of text.
          </Text>
        </View>
      </ScrollView>
      <BottomSheet
        heading="Un publish Offer"
        visiblity={visiblity}
        setVisibility={toggleModal}
        children={
          <View style={styles.modalView}>
            <View>
              <Image source={images.unpublished} style={styles.image} />
            </View>
            <Text style={styles.sortHeading}>
              Are you sure you want to un publish this offer?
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
