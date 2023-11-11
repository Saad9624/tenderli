import React from 'react';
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
import {NewInput} from '../../../common';
const renderItem = ({item}) => {
  return (
    <Input
      tabHeader={item.tabheader}
      placeHolder={item.tabinput}
      headrefontsize={12}
      borderheight={50}
      borderColor={colors.category}
      textcolor={colors.gray3}
      textfontsize={12}
      image={item.image}
      imageHeight={16}
      imageWidth={16}
      helpcircle={item.helpimage}
    />
  );
};

const CreatCompanyPage = () => {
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
        <NewInput header={'Tagline'} placeHolder={'Add Tagline'} />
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
    </SafeAreaView>
  );
};

export default CreatCompanyPage;
