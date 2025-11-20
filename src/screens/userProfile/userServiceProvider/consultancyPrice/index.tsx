import React, {useState} from 'react';
import {Pressable, SafeAreaView, Text, View} from 'react-native';
import styles from './styles';

import {NewInput} from '../../../../common';
import {NextBtn} from '..';
import {useDispatch} from 'react-redux';
import {updateServiceData} from '../../../../container/counterSlice';

const ConsultancyPrice = ({setCount}) => {
  const dispatch = useDispatch();
  const [info, setInfo] = useState({
    price: '',
    priceMethod: 'timeBasedPrice',
    hourlyRate: '',
    duration: '',
  });

  const handleChange = (key: string) => (value: string) => {
    setInfo(prevInfo => ({
      ...prevInfo,
      [key]: value,
    }));
  };

  const handleOnNext = () => {
    if (info.price == '') return alert('Enter Price');
    if (info.priceMethod == '') return alert('select Pricing Method');
    if (info.duration == '') return alert('Enter Duration');
    if (info.hourlyRate == '') return alert('Enter Hourly Price');
    const pricing = {
      pricing: [info],
    };

    console.log('pricing', pricing);

    dispatch(updateServiceData(pricing));
    setCount(1.5);
  };

  const onPressTab = val => () => {
    setInfo({
      ...info,
      priceMethod: val,
    });
  };

  return (
    <SafeAreaView style={styles.pageView}>
      <NewInput
        onChangeText={handleChange('price')}
        header={'Fixed Pricing'}
        placeHolder={'Add price'}
      />
      <Text style={styles.pricing}>Pricing Method</Text>

      <View style={styles.rowView}>
        <Pressable
          onPress={onPressTab('timeBasedPrice')}
          style={styles.pointsCircle}>
          {info.priceMethod == 'timeBasedPrice' && (
            <View style={styles.dot}></View>
          )}
        </Pressable>
        <Text style={styles.points}>Time-based Pricing</Text>
        <Pressable
          onPress={onPressTab('workBasedPrice')}
          style={styles.pointsCircle}>
          {info.priceMethod == 'workBasedPrice' && (
            <View style={styles.dot}></View>
          )}
        </Pressable>

        <Text style={styles.points}>Work-based Pricing</Text>
      </View>
      <NewInput
        onChangeText={handleChange('duration')}
        header={'Duration'}
        placeHolder={'Hourly'}
      />
      <NewInput
        showCurrency
        onChangeText={handleChange('hourlyRate')}
        header={'Set Hourly Price'}
        placeHolder={'$ 0.00'}
      />

      <NextBtn onPress={handleOnNext} />
      {/* <FlatList data={data} renderItem={renderItem} /> */}
    </SafeAreaView>
  );
};

export default ConsultancyPrice;
