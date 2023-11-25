import {View, Text, SafeAreaView, Pressable, ScrollView} from 'react-native';
import React, {useState} from 'react';
import styles from './styles';
import {Line, ProfileHeader} from '../../../components';
import {NewInput} from '../../../common';
import {globalContainer} from '../../../utils/contants';

const Filteration = () => {
  const [tab, setTab] = useState('Jobs Request');
  return (
    <SafeAreaView style={globalContainer}>
      <ProfileHeader showClose style={styles.header} heading={'Filters'} />
      <ScrollView style={{flex: 1, marginBottom: 50}}>
        <View style={styles.container}>
          <Text style={styles.typeOfRequest}>Types of Requests </Text>

          <Pressable style={[styles.tabBar]}>
            <Pressable
              onPress={() => setTab('Jobs Request')}
              style={[
                styles.tab,
                {
                  backgroundColor: tab == 'Jobs Request' ? 'black' : 'white',
                  borderTopLeftRadius: 10,
                  borderBottomStartRadius: 10,
                },
              ]}>
              <Text
                style={[
                  styles.tabText,
                  {
                    color: tab != 'Jobs Request' ? 'black' : 'white',
                  },
                ]}>
                Jobs Request
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setTab('Rental Request')}
              style={[
                styles.tab,
                {backgroundColor: tab == 'Rental Request' ? 'black' : 'white'},
              ]}>
              <Text
                style={[
                  styles.tabText,
                  {
                    color: tab != 'Rental Request' ? 'black' : 'white',
                  },
                ]}>
                Rental Request
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setTab('Purchase')}
              style={[
                styles.tab,
                {
                  backgroundColor: tab == 'Purchase' ? 'black' : 'white',
                  borderTopRightRadius: 10,
                  borderBottomRightRadius: 10,
                },
              ]}>
              <Text
                style={[
                  styles.tabText,
                  {
                    color: tab != 'Purchase' ? 'black' : 'white',
                  },
                ]}>
                Purchase{' '}
              </Text>
            </Pressable>
          </Pressable>
          <Line />

          <Text style={styles.typeOfRequest}>Types of Requests </Text>
          <View style={styles.categryView}>
            {['Category 1', 'Category 2', 'Category 3', 'Category 4'].map(
              res => (
                <View key={res} style={styles.row}>
                  <Text style={styles.categoryText}>{res}</Text>
                  <View style={styles.checkbox} />
                </View>
              ),
            )}
          </View>

          <Line />

          <View style={[styles.row1, {marginBottom: 25}]}>
            <NewInput
              containerStyle={styles.input}
              dropdown
              header="Country"
              placeHolder={'select '}
            />
            <NewInput
              containerStyle={styles.input}
              dropdown
              header="City"
              placeHolder={'select '}
            />
          </View>

          <Line />

          <Text style={styles.typeOfRequest}>Select Date</Text>
          <Text style={styles.showCalendar}>Show Calendar</Text>
          <Line />
          <Text style={styles.typeOfRequest}>Select Date</Text>
          <View style={styles.categryView}>
            {['English', 'Turkish'].map(res => (
              <View key={res} style={styles.row}>
                <Text style={styles.categoryText}>{res}</Text>
                <View style={styles.checkbox} />
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
      <View style={styles.bottomView}>
        <Text style={styles.clearAll}>Clear All</Text>
        <Pressable style={styles.applyFilter}>
          <Text style={styles.apply}>Apply Filter</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default Filteration;
