import {
  View,
  Text,
  SafeAreaView,
  Pressable,
  Image,
  ScrollView,
} from 'react-native';
import React, {useState} from 'react';
import styles from './styles';
import {BreadCrumb, ProfileHeader} from '../../../components';
import {images} from '../../../utils';
import {NewInput, OfferOption} from '../../../common';
import OneTimeDelivery from './oneTimeDelivery';
import MilestoneDelivery from './milestoneDelivery';
import {globalContainer} from '../../../utils/contants';
import {navigate} from '../../../navigation/navigationService';

const CreateOffer = () => {
  const [offerMode, setOfferMode] = useState('One Delivery');
  return (
    <SafeAreaView style={globalContainer}>
      <ProfileHeader
        onSavePress={navigate('OfferStatus')}
        saveBtn
        btnText="Send"
        heading={'Create Project'}
      />
      <ScrollView style={{flex: 1}}>
        <BreadCrumb h3 heading={'Offfer Detail'} />
        <View style={styles.row}>
          <Pressable style={styles.addImageView}>
            <Image source={images.gallery} style={styles.gallery} />
            <Text style={styles.addImage}>Add Image</Text>
          </Pressable>
          <Pressable style={styles.addView}>
            <Image source={images.plus} style={styles.plus} />
            <Text style={styles.add}>Add</Text>
          </Pressable>
        </View>

        <NewInput header={'Offer Title'} placeHolder={'Add your offer title'} />
        <NewInput
          isLarge
          multiline
          header={'Offer Description'}
          placeHolder={
            'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
          }
        />
        <NewInput
          pdf
          showPdf={false}
          header={'Add Document'}
          placeHolder={'Word, pdf, excel or any other.'}
        />

        <View style={styles.notes}>
          <Text style={styles.notesText}>
            Delivery once with “One delivery” or use “Milestones“ to delivery
            steps for more complex offers.
          </Text>
        </View>

        <OfferOption
          offerMode={offerMode}
          onPress={() => setOfferMode('One Delivery')}
          option={'One Delivery'}
          optionDes={'Deliver a finished offer'}
        />
        <OfferOption
          offerMode={offerMode}
          onPress={() => setOfferMode('Milestones')}
          option={'Milestones'}
          optionDes={'Deliver gradually in steps'}
        />

        {offerMode == 'One Delivery' && <OneTimeDelivery />}
        {offerMode == 'Milestones' && (
          <View>
            <MilestoneDelivery />

            <View style={styles.notes}>
              <Text style={styles.notesText}>
                Payments for delivered Milestones will be available after the
                entire order completed or in case the Buyer decides not to
                continue to the next Milestone.
              </Text>
            </View>
          </View>
        )}

        <Pressable onPress={navigate('AddJobOwner')} style={styles.addOwnerBtn}>
          <Image source={images.addOwner} style={styles.addOwner} />
          <Text style={styles.ownerText}>Add Job Owner</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
};

export default CreateOffer;
