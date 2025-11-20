import React, {useEffect} from 'react';
import styles from './styles';
import {
  SafeAreaView,
  Text,
  View,
  Image,
  ScrollView,
  Pressable,
} from 'react-native';
import {colors, images} from '../../../utils';
import {data, settings, support, legal} from './constant';
import {FlatList} from 'react-native';
import BreadCrum from '../../../components/breadCrumb';
import {Button} from '../../../components';
import {useDispatch, useSelector} from 'react-redux';
import {USER, emptyRentalModule} from '../../../container/counterSlice';
import {useIsFocused} from '@react-navigation/native';

const MainProfile = ({navigation}) => {
  const user = useSelector(USER);
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const renderSetting = ({item}) => {
    return (
      <Pressable
        onPress={item.route ? navigate(item.route) : null}
        style={styles.settingsView}>
        <Text style={styles.itemtext}>{item.settingitem}</Text>
        <Image style={styles.rightarrow} source={images.chevronRight} />
      </Pressable>
    );
  };

  const renderItem = ({item}) => {
    return (
      <Pressable
        onPress={item.route ? navigate(item.route) : null}
        style={styles.profileItems}>
        <Text style={styles.items}>{item.profile}</Text>
        <Text style={styles.details}>{item.details}.</Text>
      </Pressable>
    );
  };

  const navigate = route => e => navigation.navigate(route);
  useEffect(() => {
    dispatch(emptyRentalModule(null));
  }, [isFocused]);
  return (
    <SafeAreaView style={styles.pageView}>
      <View style={styles.headerview}>
        <Text style={styles.text}>Profile</Text>
        <Pressable onPress={navigate('NotificationSettings')}>
          <Image style={styles.imageview} source={images.bell} />
        </Pressable>
      </View>
      <ScrollView
        style={{flex: 1, marginBottom: 70}}
        showsVerticalScrollIndicator={false}>
        <View style={styles.rowview}>
          <View style={styles.row}>
            <View style={styles.circleJ}>
              <Text style={styles.jText}>{user?.fullName?.charAt(0)}</Text>
            </View>
            <Pressable onPress={navigate('MyProfile')} style={styles.column}>
              <Text style={styles.user}>{user?.fullName}</Text>
              <Text style={styles.profile}>Show Profile</Text>
            </Pressable>
          </View>
          <Image style={styles.rightarrow} source={images.chevronRight} />
        </View>
        <FlatList
          contentContainerStyle={{paddingHorizontal: 10}}
          data={data}
          renderItem={renderItem}
          numColumns={2}
        />
        <BreadCrum style={styles.breadCrumb} heading="Settings" />
        <FlatList data={settings} renderItem={renderSetting} />
        <BreadCrum style={styles.breadCrumb} heading="Support" />

        <FlatList data={support} renderItem={renderSetting} />
        <BreadCrum style={styles.breadCrumb} heading="Legal" />

        <FlatList data={legal} renderItem={renderSetting} />
        <View style={{marginTop: 30}} />
        <Button
          text="Switch to Company Profile"
          borderColor={colors.black}
          textColor={colors.black}
        />
        <Button
          route={'Login'}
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
