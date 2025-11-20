import React, {useState} from 'react';
import styles from './styles';
import {
  SafeAreaView,
  Text,
  View,
  Image,
  ScrollView,
  Pressable,
} from 'react-native';
import {
  CalendarModal,
  ProfileHeader,
  UserBottomTab,
} from '../../../../components';
import {colors, images} from '../../../../utils';
import StepCount from '../../../../components/stepCount';
import BreadCrum from '../../../../components/breadCrumb';
import {CalendarView} from '../../../rentalModule/scheduleProduct';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import {NextBtn} from '..';
import {useDispatch} from 'react-redux';
import {updateServiceData} from '../../../../container/counterSlice';
const Availability = ({setCount}) => {
  const dispatch = useDispatch();
  const [info, setInfo] = useState({
    scheduleDate: '',
    scheduleTime: '',
  });
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const toggleModal = () => setDatePickerVisibility(!isDatePickerVisible);
  const handleConfirm = date => {
    setDatePickerVisibility(false);

    const time = moment(date).format('hh:mm:ss');
    console.log('time', time);
    setInfo({
      ...info,
      scheduleTime: time,
    });

    setDatePickerVisibility(false);
  };

  const handleNext = () => {
    if (info.scheduleDate === '') return alert('Select Date');
    if (info.scheduleTime === '') return alert('Select Time');
    console.log('info', info);
    dispatch(updateServiceData(info));
    setCount(3);
  };

  const handleDate = e => {
    setInfo({
      ...info,
      scheduleDate: e,
    });
  };

  return (
    <SafeAreaView style={styles.pageView}>
      <ScrollView style={{marginBottom: 60}}>
        <BreadCrum h2 heading="Availability (24 hours)" />
        <Text style={styles.details}>
          If there is a day and time you do not want to provide consultancy
          services, please select it. You can make changes later from the
          Providing Service section on your profile page.
        </Text>
        <BreadCrum h2 heading="Select Date & Day" />
        <View style={styles.calenderbox}>
          <CalendarView getSelectedDate={handleDate} />
        </View>
        <BreadCrum heading="Select Time" />
        <View style={styles.row}>
          <View style={styles.timetab}>
            <Text style={styles.time}>
              {info.scheduleTime ? info.scheduleTime : `9:00 - 22:00`}
            </Text>
          </View>
          <Pressable onPress={toggleModal} style={styles.rowview}>
            <Image style={styles.editimage} source={images.pencil} />
            <Text style={styles.edit}>Edit</Text>
          </Pressable>
        </View>

        <NextBtn onPress={handleNext} />
      </ScrollView>

      <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode={'time'}
        onConfirm={handleConfirm}
        onCancel={toggleModal}
      />
    </SafeAreaView>
  );
};

export default Availability;
