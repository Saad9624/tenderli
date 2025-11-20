import React, {useState} from 'react';
import {View, Text, Image, Pressable, ScrollView} from 'react-native';
import styles from './styles';
import {images} from '../../utils';
import Modal from 'react-native-modal';

const JobRequest = ({mainText, subText, data}) => {
  const [isShareModal, setModalShare] = useState(false);
  const [dropdown, setVisilitiy] = useState(false);

  const toggleModal = () => setModalShare(!isShareModal);
  const onFollow = () => {
    setVisilitiy(!dropdown);
  };

  return (
    <View style={{zIndex: 10000}}>
      <View style={styles.jobrequestView}>
        <View style={{alignItems: 'flex-start'}}>
          <Text style={styles.jobrequesttext}>{mainText}</Text>
          <Text style={styles.subtext}>{subText}</Text>
        </View>
        <Pressable onPress={onFollow} style={styles.categoryView}>
          <Text style={styles.categorytext}>Choose Category</Text>
          <Image style={styles.arrowimage} source={images.DownArrowkey}></Image>
        </Pressable>
      </View>
      {dropdown && (
        <View style={styles.subCategoryDropDown}>
          <View style={styles.subCatContainer}>
            <Text>Choose Sub-Categories</Text>
            <Image source={images.helpcircle} style={styles.helpCircle} />
          </View>
          <ScrollView style={{maxHeight:160}}>
          {data?.map(res => {
            return (
              <View key={res?._id} style={styles.categoryRow}>
                <Text style={styles.categoryText}>
                  {res.rentalCategoryName}
                </Text>
                <Pressable onPress={toggleModal} style={styles.followBtn}>
                  <Text style={styles.followText}>Follow</Text>
                </Pressable>
              </View>
            );
          })}
          </ScrollView>
         
          {/* {[
            'Sub Category 1',
            'Sub Category 2',
            'Sub Category 3',
            'Sub Category 4',
            'Sub Category 5',
          ].map(res => {
            return (
              <View key={res} style={styles.categoryRow}>
                <Text style={styles.categoryText}>{res}</Text>
                <Pressable onPress={toggleModal} style={styles.followBtn}>
                  <Text style={styles.followText}>Follow</Text>
                </Pressable>
              </View>
            );
          })} */}
        </View>
      )}
      <Modal
        backdropColor="#232323"
        backdropTransitionOutTiming={0}
        onBackdropPress={() => setModalShare(false)}
        isVisible={isShareModal}
        swipeDirection={['up', 'left', 'right', 'down']}
        style={styles.view}>
        <RenderShareContent toggleModal={toggleModal} />
      </Modal>
    </View>
  );
};

export default JobRequest;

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
