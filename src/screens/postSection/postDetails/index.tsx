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
import {
  DescriptionBox,
  Input,
  PostHeader,
  LocationTabBar,
  CalendarModal,
} from '../../../components';
import {data, details} from './constant';
import {FlatList} from 'react-native';
import {BottomSheet, NewInput} from '../../../common';

const renderItem = ({item}) => {
  return (
    <Input
      tabHeader={item.tabheader}
      placeHolder={item.tabinput}
      headrefontsize={14}
      borderheight={52}
      borderColor={colors.borderGray}
      textcolor={colors.gray}
      textfontsize={13}
      image={item.image}
      imageHeight={18}
      imageWidth={18}
      changeremove={item.choose}
      sidetextcolor={colors.blue}
    />
  );
};
const PostDetails = () => {
  const [visitbility, setVisibility] = useState(false);
  const onSelectDate = () => setVisibility(!visitbility);
  const toggleModal = () => setVisibility(!visitbility);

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

        <FlatList data={data} renderItem={renderItem} />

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
        {/* <DescriptionBox
          tabHeader="Description *"
          placeHolder="I’m looking for recomme3dations for professionals who
          can help me with a few projects."
        /> */}
        <View style={styles.rowview}>
          <Text style={styles.botomtext}>25 character minimum</Text>
          <Text style={styles.botomtext}>0/750</Text>
        </View>
        <FlatList data={details} renderItem={renderItem} />
        <View style={styles.bottomtext}>
          <Text style={styles.tendertext}>Tender Secure</Text>
          <View style={styles.row}>
            <Image style={styles.camera} source={images.helpcircle} />
            <Image style={styles.onoff} source={images.onoff} />
          </View>
        </View>
      </ScrollView>

      <Pressable onPress={toggleModal} style={styles.rowView}>
        <Image style={styles.camera} source={images.ProfileAdd} />
        <Text style={styles.addtext}>Add Contacts</Text>
        <Image style={styles.camera} source={images.helpcircle} />
      </Pressable>
      <CalendarModal
        title="Calendar"
        setVisibility={setVisibility}
        visitbility={visitbility}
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
