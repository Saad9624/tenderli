import {View, Text, Image, ScrollView} from 'react-native';
import React from 'react';
import styles from './styles';
import {BreadCrumb} from '../../../components';
import {Calendar} from 'react-native-calendars';
import {colors, fonts, images} from '../../../utils';
import fontSize from '../../../utils/fontSize';
import {WIDTH} from '../../../utils/contants';

const ScheduleProduct = () => {
  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{flex: 1, marginBottom: 50, paddingBottom: 100}}>
        <BreadCrumb
          style={{paddingHorizontal: 0}}
          headLine={'rental product !'}
          heading={'Schedule your  '}
        />
        <Text style={styles.available}>Availability (24 hours)</Text>
        <Text style={styles.desc}>
          If there is a day and time you do not want to provide rental services,
          please select it. You can make changes later from the Rental Service
          section on your profile page.
        </Text>

        <Text style={styles.selectDate}>Select Date & Day</Text>
        <View style={styles.calendarView}>
          <Calendar
            theme={{
              arrowColor: 'black',
              arrowStyle: {},
              backgroundColor: '#ffffff',
              calendarBackground: 'white',
              textSectionTitleColor: '#858585',
              selectedDayBackgroundColor: '#00adf5',
              selectedDayTextColor: '#ffffff',
              todayTextColor: colors.blue,
              dayTextColor: 'black',
              textDayFontSize: fontSize.medium,
              textDayFontFamily: fonts.medium,
              textDayHeaderFontFamily: fonts.bold,
              textMonthFontFamily: fonts.bold,
              textMonthFontSize: fontSize.medium,
              textMonthFontWeight: '600',
              monthTextColor: 'black',
            }}
            style={{width: WIDTH / 1.2, marginTop: 20}}
            onDayPress={day => {
              console.log('selected day', day);
            }}
          />
        </View>

        <Text style={styles.selectDate}>Select Time</Text>
        <View style={styles.timeView}>
          <View style={styles.timer}>
            <Text style={styles.time}>9:00 - 22:00</Text>
          </View>
          <View style={styles.row}>
            <Image source={images.edit} style={styles.editBtn} />
            <Text style={styles.editText}>Edit</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default ScheduleProduct;
