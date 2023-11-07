import {Pressable, StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import styles from './styles';
import BreadCrum from '../../components/breadCrumb';
import {Line} from '../../components';
import {colors} from '../../utils';

const PricingCategory = () => {
  const [tab, setTab] = useState(0);
  const onPressTab = i => e => setTab(i);

  return (
    <View>
      <BreadCrum heading={'Pricing Category'} />
      <View style={styles.container}>
        <View style={styles.tabBar}>
          <Pressable
            onPress={onPressTab(0)}
            style={[
              styles.tab,
              {
                borderBottomColor: tab == 0 ? colors.blue : '#ECECEC',
              },
            ]}>
            <Text
              style={[styles.tabText, {color: tab == 0 ? 'black' : '#828282'}]}>
              Basic
            </Text>
          </Pressable>
          <Pressable
            onPress={onPressTab(1)}
            style={[
              styles.tab,
              {
                borderBottomColor: tab == 1 ? colors.blue : '#ECECEC',
              },
            ]}>
            <Text
              style={[styles.tabText, {color: tab == 1 ? 'black' : '#828282'}]}>
              Standard
            </Text>
          </Pressable>
          <Pressable
            onPress={onPressTab(2)}
            style={[
              styles.tab,
              {
                borderBottomColor: tab == 2 ? colors.blue : '#ECECEC',
              },
            ]}>
            <Text
              style={[styles.tabText, {color: tab == 2 ? 'black' : '#828282'}]}>
              Premium
            </Text>
          </Pressable>
        </View>

        <View style={styles.packageBox}>
          <View style={styles.rowJustify}>
            <Text style={styles.heading}>Package Name</Text>
            <Text style={styles.detail}>Basic Package</Text>
          </View>
          <View style={styles.columnJusty}>
            <Text style={styles.heading}>Description</Text>
            <Text style={styles.desc}>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s,
            </Text>
          </View>
          <View style={styles.rowJustify}>
            <Text style={styles.heading}>Delivery Time</Text>
            <Text style={styles.detail}>4 days</Text>
          </View>
          <View style={styles.rowJustify}>
            <Text style={styles.heading}>Price</Text>
            <Text style={styles.price}>$450.0</Text>
          </View>
          <View>
            <View style={[styles.rowJustify, {borderBottomWidth: 0}]}>
              <Text style={styles.heading}>Tags</Text>
              <Text style={styles.detail}>3 Tags</Text>
            </View>
            <View style={{flexDirection: 'row'}}>
              {[1, 2, 3].map(res => {
                return (
                  <Pressable key={res} style={styles.tagView}>
                    <Text style={styles.tagText}>{`Tag ${res}`}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default PricingCategory;
