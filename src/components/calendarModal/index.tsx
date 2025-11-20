import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import {colors, fonts, images} from '../../utils';
import fontSize from '../../utils/fontSize';
import {WIDTH} from '../../utils/contants';
import Modal from 'react-native-modal';
import {Calendar} from 'react-native-calendars';

const index = ({visitbility, setVisibility, isService, title,onDayPress}) => {
  const [selected, setSelected] = useState('');

  const toggleModal = () => setVisibility(!visitbility);

  return (
    <Modal
      backdropColor="#232323"
      backdropTransitionOutTiming={0}
      onBackdropPress={() => setVisibility(!visitbility)}
      isVisible={visitbility}
      swipeDirection={['up', 'left', 'right', 'down']}
      style={styles.view}>
      <View style={[styles.shareSheet]}>
        <View style={styles.subCatContainer}>
          <Pressable style={styles.closeBtn} onPress={toggleModal}>
            <Image source={images.close} style={styles.helpCircle} />
          </Pressable>
          <Text style={styles.category}>{title}</Text>
        </View>
        <Calendar
          markedDates={{
            [selected]: {
              selected: true,
              disableTouchEvent: true,
              selectedDotColor: 'orange',
            },
          }}
          onDayPress={day => {
            setSelected(day.dateString);
          }}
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
            onDayPress(day)
            toggleModal()
          }}
        />
        <Pressable style={styles.nextBtn}>
          <Text style={styles.selectText}>{isService ? 'Next' : 'Select'}</Text>
        </Pressable>
        <View style={{marginBottom: 20}} />
      </View>
    </Modal>
  );
};

export default index;
const styles = StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  shareSheet: {
    backgroundColor: 'white',
    // height: Platform.OS == 'android' ? HEIGHT / 2.2 : HEIGHT / 2.5,
    width: WIDTH / 1.15,
    borderRadius: 20,
    paddingHorizontal: 0,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    paddingTop: 10,
  },
  copyUrl: {
    fontFamily: fonts.regular,
    fontSize: fontSize.medium,
    color: '#4F4F4F',
    paddingVertical: 10,
    lineHeight: 30,
    paddingHorizontal: 20,
    marginTop: 20,
  },
  dock: {
    height: 5,
    width: 70,
    borderRadius: 50,
    alignSelf: 'center',
    backgroundColor: '#8489FC',
  },
  line: {
    backgroundColor: 'black',
    width: '100%',
    height: 1,
    opacity: 0.2,
  },
  image: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  shareOpt: {
    marginVertical: 10,
    alignItems: 'center',
    marginHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 15,
  },
  view: {
    margin: 0,
  },
  subCatContainer: {
    borderBottomColor: '#D9D9D9',
    borderBottomWidth: 1,
    paddingVertical: 15,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: 20,
    width: '100%',
  },
  helpCircle: {
    width: 12,
    height: 12,
    resizeMode: 'contain',
  },
  category: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.large,
    color: colors.black,
  },
  closeBtn: {
    position: 'absolute',
    left: 20,
  },
  nextBtn: {
    backgroundColor: 'black',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    marginTop: 40,
    marginVertical: 20,
  },
  selectText: {
    color: 'white',
    padding: 10,
    paddingHorizontal: 40,
    fontFamily: fonts.semiBold,
    fontSize: fontSize.small,
  },
});
