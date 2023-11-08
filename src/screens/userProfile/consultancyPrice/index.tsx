import React from 'react';
import styles from './styles';
import {SafeAreaView, Text, View} from 'react-native';
import {Input, ProfileHeader, UserBottomTab} from '../../../components';
import {colors} from '../../../utils';
import StepCount from '../../../components/stepCount';

import {data, price} from './constant';
import {FlatList} from 'react-native';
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
      textin={item.textin}
    />
  );
};

const ConsultancyPrice = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader centerheading="Providing Experience" />
      <StepCount />
      <FlatList data={price} renderItem={renderItem} />
      <Text style={styles.pricing}>Pricing Method</Text>
      <View style={styles.rowView}>
        <View style={styles.pointsCircle}>
          <View style={styles.dot}></View>
        </View>
        <Text style={styles.points}>Time-based Pricing</Text>
        <View style={styles.pointsCircle2}></View>

        <Text style={styles.points2}>Work-based Pricing</Text>
      </View>
      <FlatList data={data} renderItem={renderItem} />

      <UserBottomTab text="Next" backgroundcolor={colors.black} />
    </SafeAreaView>
  );
};

export default ConsultancyPrice;
