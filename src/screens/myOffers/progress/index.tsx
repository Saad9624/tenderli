import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import React from 'react';
import {colors, fonts, images} from '../../../utils';
import fontSize from '../../../utils/fontSize';
import {ProfileHeader} from '../../../components';
import {globalContainer} from '../../../utils/contants';

const data = [
  {
    milestone: 'Start Date',
    date: 'Date :20/07/2023',
    image: images.calend,
  },
  {
    milestone: 'Completion Date',
    date: 'Date :20/07/2023',
    image: images.completeDate,
  },
  {
    milestone: 'Delivery Duration',
    date: '14 Days',
    image: images.deliveryDuration,
  },
  {
    milestone: 'Days Left',
    date: '5 Days',
    image: images.daysLeft,
  },
  {
    milestone: 'Price',
    date: '$ 450.00',
    image: images.price,
  },
];

const MilestoneView = () => {
  const MilestoneOption = ({heading, item, index}) => {
    return (
      <View style={styles.eachRow}>
        <View style={{flexDirection: 'row'}}>
          <View style={styles.trackView}>
            <Image source={item.image} style={styles.scalendar} />
            {index != data?.length - 1 && (
              <View style={styles.dottedLine}></View>
            )}
          </View>

          <View>
            <Text style={styles.optionText}>{heading}</Text>
            <Text style={styles.date}>{item.date}</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={globalContainer}>
      <ProfileHeader heading={'In Progress'} />
      <ScrollView>
        <View style={styles.container}>
          <View style={styles.rowJustfied}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <View style={styles.dotOutLine}>
                <View style={styles.dot} />
              </View>
              <View style={{marginLeft: 10}}>
                <Text style={styles.mileStone}>2nd Milestone</Text>
                <Text style={styles.date}>{'Date :20/07/2023'}</Text>
              </View>
            </View>

            <Pressable style={styles.editBtn}>
              <Text style={styles.addMilestone}>In progress</Text>
            </Pressable>
          </View>
        </View>
        <View style={styles.milstoneSection}>
          {data?.map((res, index) => (
            <MilestoneOption
              index={index}
              item={res}
              heading={res?.milestone}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default MilestoneView;

const styles = StyleSheet.create({
  container: {
    borderColor: '#EFEFEF',
    borderWidth: 1,
    marginHorizontal: 20,
    marginVertical: 20,
    borderTopRightRadius: 5,
    borderTopLeftRadius: 5,
  },
  eachRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  optionText: {
    fontFamily: fonts.semiBold,
    color: 'black',
    fontSize: fontSize.small,
  },
  dropDownArea: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    flex: 0.5,
    justifyContent: 'center',
    borderRadius: 5,
    backgroundColor: 'black',
    fontSize: fontSize.small,
    fontFamily: fonts.regular,
  },
  dropDownValue: {
    color: 'white',
    fontFamily: fonts.semiBold,
    fontSize: fontSize.small,
  },
  dropDown: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  rowJustfied: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 15,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addCircle: {
    width: 20,
    height: 20,
    marginRight: 5,
  },
  mileStone: {
    color: 'black',
    fontFamily: fonts.medium,
    fontSize: fontSize.medium,
  },
  addMilestone: {
    color: 'black',
    fontFamily: fonts.regular,
    fontSize: fontSize.small,
    padding: 5,
    paddingHorizontal: 20,
  },
  dot: {
    backgroundColor: colors.blue,
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  dotOutLine: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderColor: colors.blue,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  dottedLine: {
    borderStyle: 'dotted',
    borderWidth: 1,
    borderColor: '#B2AFAF',
    width: 1,
    height: 50,
  },
  trackView: {
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  milstoneSection: {
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  editBtn: {
    borderColor: 'black',
    borderWidth: 1,
    borderRadius: 5,
  },

  addMilestoneView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
    marginHorizontal: 20,
  },
  addCircle: {
    width: 20,
    height: 20,
    marginRight: 5,
  },
  notes: {
    backgroundColor: '#E3E7F5',
    marginVertical: 10,
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  notesText: {
    fontSize: fontSize.small,
    lineHeight: 22,
    fontFamily: fonts.medium,
    color: 'black',
  },
  orderStarted: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
    marginRight: 15,
  },
  orderStartedView: {
    marginHorizontal: 20,
    marginTop: 20,
    flexDirection: 'row',
  },
  starred: {
    color: 'black',
    fontFamily: fonts.bold,
    fontSize: fontSize.medium,
  },
  date: {
    color: '#828282',
    fontFamily: fonts.regular,
    fontSize: fontSize.mini,
    marginTop: 5,
  },
  scalendar: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
  },
});
