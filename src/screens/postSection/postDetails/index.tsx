import React from 'react';
import styles from './styles';
import {
  SafeAreaView,
  Image,
  Text,
  ImageBackground,
  ScrollView,
  View,
} from 'react-native';
import {colors, images} from '../../../utils';
import {Input, PostHeader} from '../../../components';

const PostDetails = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <PostHeader
        backgroundColor={colors.blue}
        bordercolor={colors.blue}
        textcolor={colors.white}
      />
      <ScrollView>
        <ImageBackground style={styles.rectangle} source={images.Maskgroup}>
          <Image style={styles.camera} source={images.camera} />
          <Text style={styles.text}>Add a new photo or video</Text>
        </ImageBackground>
        <Input
          tabHeader="Name of the Job *"
          placeHolder="Full Stack Developer"
        />

        <Input
          tabHeader="Location *"
          placeHolder="St-14, Main Light Street"
          image={images.mapPin}
        />
        <Text style={styles.locationtext}>use current location</Text>
        <View style={styles.row}>
          <View>
            <Text style={styles.country}>Country</Text>
            <View style={styles.tabview}>
              <Text style={styles.texttab}>Select</Text>
              <Image style={styles.arrowimage} source={images.action} />
            </View>
          </View>
          <View>
            <Text style={styles.country}>Country</Text>
            <View style={styles.tabview}>
              <Text style={styles.texttab}>Select</Text>
              <Image style={styles.arrowimage} source={images.action} />
            </View>
          </View>
        </View>

        <Text style={styles.description}>Description *</Text>
        <View style={styles.descriptionbox}>
          <Text style={styles.details}>
            I’m looking for recomme3dations for professionals who can help me
            with a few projects.
          </Text>
        </View>
        <View style={styles.rowview}>
          <Text style={styles.botomtext}>25 character minimum</Text>
          <Text style={styles.botomtext}>0/750</Text>
        </View>
        <Input
          tabHeader="File types you can add"
          placeHolder="pdf, word,excel, power point, dwg, kml, kmz"
        />

        <Input
          tabHeader="Deadline for bidding"
          placeHolder="12/3/2023"
          image={images.calendarDays}
        />
        <View style={styles.bottomtext}>
          <Text style={styles.tendertext}>Tender Secure</Text>
          <View style={styles.row}>
            <Image style={styles.camera} source={images.helpcircle} />
            <Image style={styles.onoff} source={images.onoff} />
          </View>
        </View>
        <View style={styles.rowView}>
          <Image style={styles.camera} source={images.ProfileAdd} />
          <Text style={styles.addtext}>Add Contacts</Text>
          <Image style={styles.camera} source={images.helpcircle} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default PostDetails;
