import React, {useState} from 'react';
import styles from './styles';
import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {images} from '../../../utils';
import {
  SearchBar,
  JobCategories,
  HiringItem,
  JobRequest,
} from '../../../components';
import Modal from 'react-native-modal';

const JobsRequest = () => {
  const [isShareModal, setModalShare] = useState(false);

  const toggleModal = () => setModalShare(!isShareModal);
  return (
    <SafeAreaView style={styles.pageView}>
      <ScrollView>
        <SearchBar
          mainText="Search"
          subText="People.Company.Event"
          image={images.Frame}
        />
        <JobCategories />

        <JobRequest
          onPressCategory={toggleModal}
          mainText="Job Requests"
          subText="07 Sub-Categories"
        />
        <HiringItem
          jobtitle="Looking for a Graphic Designer"
          detail="Lorem Ipsum is simply dummy text of the printing and
        typesetting industry."
          location="Islamabad, Pakistan"
          date="18-23 Dec"
          showReview
          image={images.marriot}
        />
      </ScrollView>
      <Modal
        backdropColor="#232323"
        backdropTransitionOutTiming={0}
        onBackdropPress={() => setModalShare(false)}
        isVisible={isShareModal}
        swipeDirection={['up', 'left', 'right', 'down']}
        style={styles.view}>
        <RenderShareContent toggleModal={toggleModal} />
      </Modal>
    </SafeAreaView>
  );
};

export default JobsRequest;

const RenderShareContent = ({toggleModal}) => {
  return (
    <View style={[styles.shareSheet, {width: '100%'}]}>
      <View style={styles.subCatContainer}>
        <Pressable style={styles.closeBtn} onPress={toggleModal}>
          <Image source={images.close} style={styles.helpCircle} />
        </Pressable>
        <Text style={styles.category}>Category Following</Text>
      </View>
      <Text style={styles.copyUrl}>
        When you follow this category, all job postings published in this
        category will be displayed on the home page. We'll also send you
        notifications when jobs are posted so you can stay informed about them.
        “You will be able to turn off notifications at any time from
        notification settings.
      </Text>
      <View style={{marginBottom: 40}} />
    </View>
  );
};
