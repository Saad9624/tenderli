import React, {useState} from 'react';
import styles from './styles';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  Button,
  Image,
} from 'react-native';
import {images} from '../../../utils';
import {
  // HomePageHeader,
  HomeJobsPortal,
  HiringTab,
  ActiveJobTab,
  SearchBar,
} from '../../../components';
// import MapView, {Marker} from 'react-native-maps';

const Maps = () => {
  const [selectedMarker, setSelectedMarker] = useState(null);
  // const [popups, setPopups] = useState([]);

  const customMapStyle = [
    {
      elementType: 'geometry',
      stylers: [
        {
          color: '#f5f5f5',
        },
      ],
    },
    {
      elementType: 'labels.icon',
      stylers: [
        {
          visibility: 'off',
        },
      ],
    },
    {
      elementType: 'labels.text.fill',
      stylers: [
        {
          color: '#616161',
        },
      ],
    },
    // Add more style configurations as needed
  ];

  const popups = [
    {
      id: 1,
      title: "We're looking for Social",
      description: 'Description 1',
      coordinate: {latitude: 37.78825, longitude: -122.4324},
    },
    {
      id: 2,
      title: 'Looking for graphic',
      description: 'Description 2',
      coordinate: {latitude: 37.79825, longitude: -122.4424},
    },
    // {
    //   id: 3,
    //   title: 'Job 3',
    //   description: 'Description 3',
    //   coordinate: {latitude: 37.80825, longitude: -122.4524},
    // },
    // {
    //   id: 4,
    //   title: 'Job 4',
    //   description: 'Description 4',
    //   coordinate: {latitude: 37.81825, longitude: -122.4624},
    // },
    // {
    //   id: 5,
    //   title: 'Job 5',
    //   description: 'Description 5',
    //   coordinate: {latitude: 37.82825, longitude: -122.4724},
    // },
  ];

  // const handleMarkerPress = marker => {
  //   setPopups(prevPopups => [...prevPopups, marker]);
  // };

  // const handlePopupClose = popup => {
  //   setPopups(prevPopups => prevPopups.filter(p => p.id !== popup.id));
  // };
  return (
    <SafeAreaView style={styles.pageView}>
      <SearchBar
        subText={'Jobs . Sectors . Company'}
        mainText={'Search for a job'}
      />
      {/* <ScrollView> */}
      {/* <HomePageHeader
          mainText="Search"
          subText="People.Company.Event"
          image={images.Frame}
        /> */}
      <HomeJobsPortal />
      {/* <MapView
        customMapStyle={customMapStyle}
        style={{flex: 1}}
        initialRegion={{
          latitude: 37.78825,
          longitude: -122.4324,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}>
        {popups.map(popup => (
          <Marker key={popup.id} coordinate={popup.coordinate}>
            <PopupComponent data={popup} />
          </Marker>
        ))}
      </MapView> */}

      {/* <MapView
          style={{flex: 1}}
          initialRegion={{
            latitude: 37.78825,
            longitude: -122.4324,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          }}
        /> */}
      {/* <ImageBackground style={styles.mapView} source={images.bgMap}>
          <HiringTab text="We’re hiring Accountant" />
        </ImageBackground> */}
      {/* </ScrollView> */}
      <ActiveJobTab />
    </SafeAreaView>
  );
};

export default Maps;

const PopupComponent = ({data, onClose}) => (
  <View style={styles.mapitems}>
    <Image style={styles.tlogo} source={images.tLogo} />
    <View>
      <Text style={styles.mapitemtext}>{data.title}</Text>
      <Text style={styles.description}>{data.description}</Text>
    </View>
  </View>
);
