import {View, Text, Image} from 'react-native';
import React, {useState} from 'react';
import styles from './styles';
import {BreadCrumb, Line} from '../../../components';
import {colors, images} from '../../../utils';
import Slider from '@react-native-community/slider';
import {useDispatch} from 'react-redux';
import {updateRentalModule} from '../../../container/counterSlice';

const RentalPrice = () => {
  const [progress, setProgress] = useState(0);
  const dispatch = useDispatch();

  const handleOnValueChange = progress => {
    setProgress(progress);
    dispatch(
      updateRentalModule({
        basePrice: progress,
      }),
    );
  };

  return (
    <View style={styles.container}>
      <BreadCrumb
        style={{paddingHorizontal: 0}}
        headLine={'Rental Product !'}
        heading={'Set the price of your '}
      />

      <Slider
        // disabled={route?.params?.onView}
        style={{
          width: '100%',
          height: 20,
          alignSelf: 'center',
          marginBottom: 20,
        }}
        minimumValue={0}
        step={1}
        value={progress}
        maximumValue={1000}
        // thumbImage={images.thumb}
        minimumTrackTintColor={'black'}
        maximumTrackTintColor="#ECECEC"
        thumbTintColor={colors.blue}
        onValueChange={handleOnValueChange}
        tapToSeek={true}
      />
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 15,
        }}>
        <Text style={styles.h1}>$ 0.00</Text>
        <Text style={styles.h1}>$ 1000</Text>
      </View>

      <View style={styles.priceView}>
        <Text style={styles.price}>$ {progress}</Text>
        <Image source={images.editImage} style={styles.editImage} />
      </View>

      <View style={styles.priceContainer}>
        <View style={styles.baseRow}>
          <Text style={styles.h1}>Base Price</Text>
          <Text style={styles.h1}>$ {progress}</Text>
        </View>
        <View style={styles.baseRow}>
          <Text style={styles.h1}>Service fee</Text>
          <Text style={styles.h1}>$ 10</Text>
        </View>

        <Line />

        <View style={styles.baseRow}>
          <Text style={styles.h1}>Client Price</Text>
          <Text style={styles.h1}>$ {progress + 10}</Text>
        </View>
      </View>
      <View
        style={[
          styles.priceContainer,
          {
            borderColor: '#D1D1D6',
            paddingVertical: 1,
          },
        ]}>
        <View style={styles.baseRow}>
          <Text style={styles.h1}>You Earn</Text>
          <Text style={styles.h1}>$ {progress + 10}</Text>
        </View>
      </View>
    </View>
  );
};

export default RentalPrice;
