import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, View, Image, ScrollView} from 'react-native';
import {colors, images} from '../../../utils';
import {data, settings, support, legal} from './constant';
import {FlatList} from 'react-native';
import BreadCrum from '../../../components/breadCrumb';
import {Button} from '../../../components';

const renderSetting = ({item}) => {
  return (
    <View style={styles.settingsView}>
      <Text style={styles.itemtext}>{item.settingitem}</Text>
      <Image style={styles.rightarrow} source={images.chevronRight} />
    </View>
  );
};
const renderItem = ({item}) => {
  return (
    <View style={styles.boxView}>
      <View style={styles.profileItems}>
        <Text style={styles.items}>{item.profile}</Text>
        <Text style={styles.details}>{item.details}.</Text>
      </View>
    </View>
  );
};
const MainProfile = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <View style={styles.headerview}>
        <Text style={styles.text}>Profile</Text>

        <Image style={styles.imageview} source={images.bell} />
      </View>
      <ScrollView>
        <View style={styles.rowview}>
          <View style={styles.row}>
            <View style={styles.circleJ}>
              <Text style={styles.jText}>J</Text>
            </View>
            <View style={styles.column}>
              <Text style={styles.user}>John Daliey</Text>
              <Text style={styles.profile}>Show Profile</Text>
            </View>
          </View>
          <Image style={styles.rightarrow} source={images.chevronRight} />
        </View>
        <FlatList data={data} renderItem={renderItem} numColumns={2} />
        <BreadCrum heading="Settings" />
        <FlatList data={settings} renderItem={renderSetting} />
        <BreadCrum heading="Support" />

        <FlatList data={support} renderItem={renderSetting} />
        <BreadCrum heading="Legal" />

        <FlatList data={legal} renderItem={renderSetting} />

        <Button
          text="Switch to Company Profile"
          borderColor={colors.black}
          textColor={colors.black}
        />
        <Button
          text="Log out"
          borderColor={colors.black}
          textColor={colors.white}
          backgroundColor={colors.black}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default MainProfile;
