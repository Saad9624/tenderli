import React, {useEffect, useState} from 'react';
import {Image, Pressable, ScrollView, Text, View} from 'react-native';
import {BreadCrumb} from '../../../components';
import styles from './styles';
import {images} from '../../../utils';
import {useDispatch} from 'react-redux';
import {updateRentalModule} from '../../../container/counterSlice';

const Amentites = () => {
  const [guestCounter, setGuestCounter] = useState(0);
  const [bedroomCount, setBedroomCount] = useState(0);
  const [bedCount, setBedsCount] = useState(0);
  const [bathroomCount, setBathroomCount] = useState(0);
  const dispatch = useDispatch();
  const handleGuestCount = type => {
    setGuestCounter(type == '-' ? guestCounter - 1 : guestCounter + 1);
  };

  useEffect(() => {
    if (guestCounter > 0) {
      dispatch(updateRentalModule({guestCounts: guestCounter}));
    }
  }, [guestCounter]);
  useEffect(() => {
    if (bedroomCount > 0) {
      dispatch(updateRentalModule({bedRoomsCounts: bedroomCount}));
    }
  }, [bedroomCount]);
  useEffect(() => {
    if (bedCount > 0) {
      dispatch(updateRentalModule({BedsCounts: bedCount}));
    }
  }, [bedCount]);
  useEffect(() => {
    if (bathroomCount > 0) {
      dispatch(updateRentalModule({BahtroomCounts: bathroomCount}));
    }
  }, [bathroomCount]);

  const handleBedRoomCount = type => {
    setBedroomCount(type == '-' ? bedroomCount - 1 : bedroomCount + 1);
  };

  const handleBedCount = type => {
    setBedsCount(type == '-' ? bedCount - 1 : bedCount + 1);
  };

  const handleBathRoomCount = type => {
    setBathroomCount(type == '-' ? bathroomCount - 1 : bathroomCount + 1);
  };

  return (
    <View style={styles.container}>
      <BreadCrumb
        style={{paddingHorizontal: 0}}
        headLine={'about your place !'}
        heading={'Share some basics information '}
      />

      <ScrollView>
        <RenderAmenities
          handleCount={handleGuestCount}
          image={images.guest}
          amenityName={'Guest'}
          count={guestCounter}
        />
        <RenderAmenities
          handleCount={handleBedRoomCount}
          image={images.bedroom}
          amenityName={'Bedrooms'}
          count={bedroomCount}
        />
        <RenderAmenities
          handleCount={handleBedCount}
          image={images.bed}
          amenityName={'Beds'}
          count={bedCount}
        />
        <RenderAmenities
          handleCount={handleBathRoomCount}
          image={images.bathtub}
          amenityName={'Bathrooms'}
          count={bathroomCount}
        />
      </ScrollView>
    </View>
  );
};

export default Amentites;

const RenderAmenities = ({image, amenityName, count, handleCount}) => {
  const handleSetCount = type => () => {
    handleCount(type);
  };
  return (
    <View style={styles.amenityView}>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        <Image source={image} style={styles.amenityImage} />
        <Text style={styles.amenityText}>{amenityName}</Text>
      </View>

      <View style={styles.amenityCounter}>
        <Pressable onPress={handleSetCount('-')} style={styles.minus}>
          <Text style={styles.action}>-</Text>
        </Pressable>
        <View style={styles.counter}>
          <Text style={{color: 'black'}}>{count}</Text>
        </View>
        <Pressable onPress={handleSetCount('+')} style={styles.plus}>
          <Text style={styles.action}>+</Text>
        </Pressable>
      </View>
    </View>
  );
};
