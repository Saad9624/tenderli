import React, {useState} from 'react';
import styles from './styles';
import {
  SafeAreaView,
  Image,
  Text,
  ImageBackground,
  ScrollView,
  View,
  Pressable,
} from 'react-native';
import {colors, images} from '../../../utils';
import {PostHeader, CalendarModal} from '../../../components';
import {BottomSheet, NewInput} from '../../../common';
import {navigate} from '../../../navigation/navigationService';

const PostDetails = () => {
  const [visitbility, setVisibility] = useState(false);
  const onSelectDate = () => setVisibility(!visitbility);
  const toggleModal = () => setVisibility(!visitbility);
  const toggleModal1 = () => setCalendar(!calendarVisbility);

  const [calendarVisbility, setCalendar] = useState(false);

  return (
    <SafeAreaView style={styles.pageView}>
      <PostHeader
        backgroundColor={colors.blue}
        bordercolor={colors.blue}
        textcolor={colors.white}
      />
      <ScrollView>
        <View style={styles.boxview}>
          <ImageBackground style={styles.rectangle} source={images.Maskgroup}>
            <Image style={styles.camera} source={images.camimage} />
            <Text style={styles.text}>Add a new photo or video</Text>
          </ImageBackground>
        </View>

        <NewInput
          header={'Name of the Job *'}
          placeHolder={'Full Stack Developer'}
        />

        <NewInput
          header={'Location *'}
          placeHolder={'St-14, Main Light Street'}
        />

        <Text style={styles.locationtext}>use current location</Text>

        <View style={styles.rowLocation}>
          <NewInput
            containerStyle={styles.input}
            dropdown
            header="Country"
            placeHolder={'select '}
          />
          <NewInput
            containerStyle={styles.input}
            dropdown
            header="City"
            placeHolder={'select '}
          />
        </View>

        <NewInput
          multiline
          header={'Description *'}
          isLarge
          placeHolder={
            'I’m looking for recomme3dations for professionals who can help me with a few projects.'
          }
        />

        <NewInput
          header={'File types you can add'}
          placeHolder={'pdf, word,excel, power point, dwg, kml, kmz'}
          pdf={'Choose'}
        />
        <NewInput
          onPress={toggleModal1}
          header={'Deadline for bidding'}
          placeHolder={'12/3/2023'}
        />

        <View style={styles.rowview}>
          <Text style={styles.botomtext}>25 character minimum</Text>
          <Text style={styles.botomtext}>0/750</Text>
        </View>

        <View style={styles.bottomtext}>
          <Text style={styles.tendertext}>Tender Secure</Text>
          <View style={styles.row}>
            <Image style={styles.camera} source={images.helpcircle} />
            <Image style={styles.onoff} source={images.onoff} />
          </View>
        </View>

        <Pressable onPress={navigate('AddJobOwner')} style={styles.rowView}>
          <Image style={styles.camera} source={images.ProfileAdd} />
          <Text style={styles.addtext}>Add Contacts</Text>
          <Pressable onPress={toggleModal}>
            <Image style={styles.camera} source={images.helpcircle} />
          </Pressable>
        </Pressable>
      </ScrollView>

      <CalendarModal
        title="Calendar"
        setVisibility={setCalendar}
        visitbility={calendarVisbility}
        isService
      />
      <BottomSheet
        heading="Add Contact"
        visiblity={visitbility}
        setVisibility={toggleModal}
        children={
          <View style={styles.textview}>
            <Text style={styles.acounttext}>
              The people you add will not appear in your job posting. However,
              they can see the offers you receive and message the bidders with
              you. “By adding your partner or teammate, you can let them see all
              the offers.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default PostDetails;
