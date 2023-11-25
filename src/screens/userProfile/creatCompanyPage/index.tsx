import React, {useState} from 'react';
import styles from './styles';
import {SafeAreaView, Text, Image, View, ScrollView} from 'react-native';
import ProfileHeader from '../../../components/profilHeader';
import {
  Input,
  Button,
  DescriptionBox,
  // LocationTabBar,
} from '../../../components';
import {colors, images} from '../../../utils';
import {data, name, company} from './constant';
import {FlatList} from 'react-native';
import {BottomSheet, NewInput} from '../../../common';

const CreatCompanyPage = () => {
  const [visiblity, setVisibility] = useState(false);
  const onPress = () => setVisibility(!visiblity);
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader heading="Create company page" />
      <ScrollView>
        <View style={styles.rowView}>
          <View style={styles.uploadlogoBox}>
            <Image style={styles.rectangle1} source={images.Rectangle} />
            <Image style={styles.rectangle2} source={images.Rectangle2} />
            <Image style={styles.rectangle3} source={images.Rectangle} />
          </View>
          <Text style={styles.upload}>Upload Company Logo</Text>
        </View>

        <NewInput header={'Name'} placeHolder={'Add your organization name'} />
        <NewInput
          isLarge
          multiline
          header={'About'}
          placeHolder={'Add about your organization'}
        />
        <NewInput
          header={'Company address'}
          placeHolder={'Add your company address'}
        />

        <View style={styles.row1}>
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
          header={'Industry'}
          placeHolder={'ex. Information services'}
          dropdown
        />
        <NewInput
          header={'Website'}
          placeHolder={'Begin with http:// or www.'}
        />
        <NewInput
          onPressTag={onPress}
          header={'Tagline'}
          placeHolder={'Add Tagline'}
        />
        <NewInput header={'Company size'} placeHolder={'select size'} />
        <View style={styles.checkview}>
          <Image style={styles.squarechkimage} source={images.checksquare} />
          <Text style={styles.text}>
            I verify that I am an authorized representative of this organization
            and have the right to act on its behalf in the creation and
            management of this page. The organization and I agree to the
            additional terms for Pages.
          </Text>
        </View>
        <Button
          text="Create Page"
          backgroundColor={colors.blue}
          borderColor={colors.blue}
          textColor={colors.white}
        />
      </ScrollView>

      <BottomSheet
        heading="Importance of Tagline"
        visiblity={visiblity}
        setVisibility={setVisibility}
        children={
          <View>
            <Text style={styles.taglineText}>
              {' '}
              Lorem Ipsum has been the industry's standard dummy text ever since
              the 1500s, when an unknown printer took a galley of type and
              scrambled it to make a type specimen book. It has survived not
              only five centuries, but also the leap into electronic
              typesetting, remaining essentially unchanged.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default CreatCompanyPage;
