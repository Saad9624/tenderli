import * as React from 'react';
import {View, Image, Text} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import images from '../utils/images';
import {colors, fonts} from '../utils';
import {
  HomePage,
  MainProfile,
  Notice,
  PostPhotos,
  ServiceLandingScreen,
} from '../screens';

const Stack = createBottomTabNavigator();

const Route = ({navigation, route}) => {
  return (
    <Stack.Navigator
      backBehavior="history"
      initialRouteName={'Home'}
      screenOptions={({route}) => ({
        headerShown: false,
        animation: 'slide_from_right',
      })}
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarHideOnKeyboard: true,
        tabBarActiveBackgroundColor: '#F4F4F4',
        tabBarInactiveBackgroundColor: '#F4F4F4',

        tabBarStyle: {
          height: 70,
          backgroundColor: '#F4F4F4',
          marginVertical: 10,
          // paddingVertical: 10,
          // borderRadius: 55,
          position: 'absolute',
          overflow: 'hidden',
          shadowColor: '#000',
          shadowOffset: {
            width: 0,
            height: 2,
          },
          shadowOpacity: 0.25,
          shadowRadius: 3.84,
          // elevation: 3,
          // borderTopWidth: 3,
          // borderTopColor: '#e8e8e8',
          // borderBottomWidth: 3,
          // borderBottomColor: '#e8e8e8',
        },

        // tabBarItemStyle: {
        //   borderBottomWidth: 2,
        //   borderBottomColor: '',
        // },
        tabBarIcon: ({focused}) => {
          let iconName, selected, iconText, isCreate;
          if (route.name === 'Home') {
            iconName = images.bottom1;
            iconText = 'Today';
            isCreate = false;
            selected = focused ? true : false;
          } else if (route.name == 'Services') {
            iconName = images.bottom2;
            isCreate = false;
            selected = focused ? true : false;
          } else if (route.name == 'Post') {
            iconName = images.bottom3;
            isCreate = false;
            selected = focused ? true : false;
          } else if (route.name == 'Notices') {
            iconName = images.bottom4;
            isCreate = false;
            selected = focused ? true : false;
          } else if (route.name == 'Profile') {
            iconName = images.bottom5;
            isCreate = false;
            selected = focused ? true : false;
          }
          return (
            <View
              style={
                {
                  // height: 80
                  // alignItems: 'center',
                  // justifyContent: 'center',
                  // backgroundColor: 'red'
                }
              }>
              {/* {focused && <View style={{ width: 35, height: 4, backgroundColor: '#8489FC', position: 'absolute', borderRadius: 15 }} />} */}

              <View
                style={{
                  width: 60,
                  // height: 70,
                  alignItems: 'center',
                  justifyContent: 'center',
                  // borderColor: !focused ? 'transparent' : '#8489FC',
                  // borderTopWidth: 4,
                  paddingTop: 10,
                  // marginTop: 25,
                }}>
                <Image
                  source={iconName}
                  style={{
                    width: 22,
                    height: 22,
                    resizeMode: 'contain',
                    tintColor: selected ? colors.blue : '#828282',
                  }}
                />
                <Text
                  style={{
                    fontSize: 10,
                    marginTop: 2,
                    color: selected ? colors.blue : '#8F969E',
                    fontFamily: selected ? fonts.medium : fonts.light,
                  }}>
                  {route?.name}
                </Text>
              </View>
            </View>
          );
        },
      })}>
      <Stack.Screen name={'Home'} component={HomePage} />
      <Stack.Screen name={'Services'} component={ServiceLandingScreen} />
      <Stack.Screen name="Post" component={PostPhotos} />
      <Stack.Screen name="Notices" component={Notice} />
      <Stack.Screen name="Profile" component={MainProfile} />
    </Stack.Navigator>
  );
};

export default Route;
