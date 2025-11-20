import {Image, Platform, Pressable, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import BreadCrum from '../breadCrumb';
import {colors, fonts, images} from '../../utils';
import fontSize from '../../utils/fontSize';
import {requestLocationPermission} from '../../utils/contants';
import GetLocation from 'react-native-get-location';
import MapView, {Marker} from 'react-native-maps';

const LocationComponent = ({style, showLocation, getLoc,lat,lng,location,showLocationDetails}:any) => {
  
  const askPersmissn = () => {
    if (Platform.OS == 'ios') {
      getCurrent();
    } else {
      requestLocationPermission(res => {
        getCurrent();
      });
    }
  };

  const getCurrent = async () => {
    GetLocation.getCurrentPosition({
      enableHighAccuracy: true,
      timeout: 60000,
    })
      .then(location => {
        console.log(location);
        getLoc(location);
        // setPosition({
        //   lat: location.latitude,
        //   lng: location.longitude,
        // });
        alert('Location fetched');
      })
      .catch(error => {
        const {code, message} = error;
        console.warn(code, message);
      });
  };

  return (
    <View style={style}>
      {showLocation && (
        <BreadCrum style={{paddingHorizontal: 0}} heading={'Job Location'} />
      )}

      {showLocation && (
        <Pressable onPress={askPersmissn}>
          <Text style={styles.userCurrent}>Use Current Location</Text>
        </Pressable>
      )}
       <MapView
        style={{height:200,borderRadius:10}}
        initialRegion={{
          latitude: lat,
          longitude: lng,
          latitudeDelta: 0.5,
          longitudeDelta: 0.5,
        }}>
          <Marker
          coordinate={{
            latitude: lat,
            longitude: lng,
          }}
          title={location}
        />
     
      </MapView>
      {/* <Image source={images.map} style={styles.map} /> */}
      {showLocationDetails && (
        <>
          <Text style={styles.country}>{location}</Text>
          <Text style={styles.desc}>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.{' '}
          </Text>
        </>
      )}
    </View>
  );
};

export default LocationComponent;

const styles = StyleSheet.create({
  map: {
    width: '100%',
    height: 180,
    resizeMode: 'stretch',
    borderRadius: 20,
  },
  country: {
    fontFamily: fonts.medium,
    fontSize: fontSize.medium,
    marginTop: 20,
    color: 'black',
  },
  desc: {
    fontFamily: fonts.light,
    fontSize: fontSize.small,
    marginTop: 5,
    color: '#717171',
    lineHeight: 20,
  },
  userCurrent: {
    marginVertical: 20,
    color: colors.blue,
    textDecorationLine: 'underline',
    fontFamily: fonts.bold,
    fontSize: fontSize.small,
  },
});
