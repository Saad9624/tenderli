import {View, Text, Image, ScrollView, Pressable} from 'react-native';
import React, {useEffect, useState} from 'react';
import styles from './styles';
import {BreadCrumb} from '../../../components';
import {Calendar} from 'react-native-calendars';
import {colors, fonts, images} from '../../../utils';
import fontSize from '../../../utils/fontSize';
import {WIDTH} from '../../../utils/contants';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import {useDispatch} from 'react-redux';
import {updateRentalModule} from '../../../container/counterSlice';

const ScheduleProduct = () => {
  const [info, setInfo] = useState({
    date: '',
    startTime: '9:00',
    endTime: '1:00',
  });

  const handleDate = e => {
    setInfo({
      ...info,
      date: e,
    });
  };

  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const toggleModal = () => setDatePickerVisibility(!isDatePickerVisible);

  const [endDate, setEndDate] = useState(false);
  const toggleEndDate = () => setEndDate(!endDate);
  const dispatch = useDispatch();
  const handleConfirm = date => {
    setDatePickerVisibility(false);

    const time = moment(date).format('hh:mm:ss');
    setInfo({
      ...info,
      startTime: time,
    });

    setDatePickerVisibility(false);
  };

  const handleConfirmEndDate = date => {
    setEndDate(false);

    const time = moment(date).format('hh:mm:ss');
    setInfo({
      ...info,
      endTime: time,
    });

    setEndDate(false);
  };

  useEffect(() => {
    if (info) {
      dispatch(updateRentalModule(info));
    }
  }, [info]);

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

        <View style={styles.calenderbox}>
          <CalendarView getSelectedDate={handleDate} />
        </View>

        <Text style={styles.selectDate}>Select Time</Text>
        <View style={styles.timeView}>
          <View style={styles.timer}>
            <Text style={styles.time}>
              {info.startTime + ' - ' + info.endTime}
            </Text>
          </View>
          <View>
            <Pressable onPress={toggleModal} style={styles.row}>
              <Image source={images.edit} style={styles.editBtn} />
              <Text style={styles.editText}>Start Date</Text>
            </Pressable>
            <Pressable
              onPress={toggleEndDate}
              style={[styles.row, {marginVertical: 10}]}>
              <Image source={images.edit} style={styles.editBtn} />
              <Text style={styles.editText}>End Date</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>

      <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode={'time'}
        onConfirm={handleConfirm}
        onCancel={toggleModal}
      />
      <DateTimePickerModal
        isVisible={endDate}
        mode={'time'}
        onConfirm={handleConfirmEndDate}
        onCancel={toggleEndDate}
      />
    </View>
  );
};

export default ScheduleProduct;

export const CalendarView = ({getSelectedDate}) => {
  const [selected, setSelected] = useState('');

  return (
    <View style={styles.calendarView}>
      <Calendar
        markingType={'custom'}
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
        markedDates={{
          [selected]: {
            selected: true,
            disableTouchEvent: true,
            selectedDotColor: 'orange',
          },
        }}
        style={{width: WIDTH / 1.2, marginTop: 20}}
        onDayPress={day => {
          setSelected(day.dateString);
          getSelectedDate(day.dateString);
        }}
      />
    </View>
  );
};
