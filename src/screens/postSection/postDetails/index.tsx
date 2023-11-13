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

const [visitbility, setVisibility] = useState(false);
const onSelectDate = () => setVisibility(!visitbility);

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
        <Pressable onPress={onSelectDate} style={styles.row}>
          <LocationTabBar
            tabHeader="Country"
            placeHolder="Select"
            image={images.action}
          />
          <LocationTabBar
            tabHeader="City"
            placeHolder="Select"
            image={images.action}
          />
        </Pressable>

        <DescriptionBox
          tabHeader="Description *"
          placeHolder="I’m looking for recomme3dations for professionals who
          can help me with a few projects."
        />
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
        <View style={styles.rowView}>
          <Image style={styles.camera} source={images.ProfileAdd} />
          <Text style={styles.addtext}>Add Contacts</Text>
          <Image style={styles.camera} source={images.helpcircle} />
        </View>

        {/* <CalendarModal
          setVisibility={setVisibility}
          visitbility={visitbility}
        /> */}
      </ScrollView>
    </SafeAreaView>
  );
};

export default PostDetails;
