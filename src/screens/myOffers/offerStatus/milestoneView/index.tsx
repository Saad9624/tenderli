import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import React from 'react';
import {colors, fonts, images} from '../../../../utils';
import fontSize from '../../../../utils/fontSize';
import {ExtandableTab} from '../../../../common';
import {Line} from '../../../../components';
import {navigate} from '../../../../navigation/navigationService';

const data = [
  {
    milestone: '1st Milestone',
    date: 'Date :20/07/2023',
  },
  {
    milestone: '2st Milestone',
    date: 'Date :20/07/2023',
  },
  {
    milestone: '3st Milestone',
    date: 'Date :20/07/2023',
  },
];

const MilestoneView = () => {
  const MilestoneOption = ({heading, dropDownValue, index}) => {
    return (
      <View style={styles.eachRow}>
        <View style={{flexDirection: 'row'}}>
          <View style={styles.trackView}>
            <View style={styles.dotOutLine}>
              <View style={styles.dot} />
            </View>
            {index != data?.length - 1 && (
              <View style={styles.dottedLine}></View>
            )}
          </View>

          <View>
            <Text style={styles.optionText}>{heading}</Text>
            <Text style={styles.date}>{'Date :20/07/2023'}</Text>
          </View>
        </View>
        {index == 1 ? (
          <Pressable
            onPress={navigate('Progress')}
            style={styles.inProgressBtn}>
            <Text style={[styles.dropDownValue, {color: 'black'}]}>
              {'In progress'}
            </Text>
          </Pressable>
        ) : (
          <Pressable style={styles.dropDownArea}>
            <Text style={styles.dropDownValue}>{'Completed'}</Text>
          </Pressable>
        )}
      </View>
    );
  };

  return (
    <View style={{flex: 1}}>
      <ScrollView>
        <View style={styles.container}>
          <View style={styles.rowJustfied}>
            <Text style={styles.mileStone}>Milestones</Text>
            <View style={styles.editBtn}>
              <Text style={styles.addMilestone}>Edit</Text>
            </View>
          </View>
          <View style={styles.milstoneSection}>
            {data?.map((res, index) => (
              <MilestoneOption
                index={index}
                heading={res?.milestone}
                inputValue={res?.date}
              />
            ))}
          </View>
        </View>

        <View style={styles.addMilestoneView}>
          <Image style={styles.addCircle} source={images.pluscircle} />
          <Text style={styles.mileStone}>Add a Milestone</Text>
        </View>
        <View style={styles.notes}>
          <Text style={styles.notesText}>
            Your Delivery date is expected to be after 10-15 days.{'\n'}Date:
            02/8/2023
          </Text>
        </View>

        <ExtandableTab heading="Resolution accepted" />
        <ExtandableTab heading="Resolution accepted" />
        <Line />

        <View style={styles.orderStartedView}>
          <Image source={images.orderStarted} style={styles.orderStarted} />
          <View>
            <Text style={styles.starred}>Order Started</Text>
            <Text style={styles.date}>14/07/2023</Text>
          </View>
        </View>
      </ScrollView>
    </View>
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
    fontFamily: fonts.regular,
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
  inProgressBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    flex: 0.5,
    justifyContent: 'center',
    borderRadius: 5,
    borderColor: 'black',
    borderWidth: 1,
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
    fontFamily: fonts.bold,
    fontSize: fontSize.medium,
  },
  addMilestone: {
    color: colors.blue,
    fontFamily: fonts.extraBold,
    fontSize: fontSize.medium,
    padding: 5,
    paddingHorizontal: 20,
    textDecorationLine: 'underline',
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
    borderColor: colors.blue,
    width: 1,
    height: 50,
  },
  trackView: {
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  date: {
    color: '#717171',
    fontFamily: fonts.regular,
    marginTop: 2,
    fontSize: fontSize.small,
  },
  milstoneSection: {
    backgroundColor: '#F5F5F5',
    paddingVertical: 10,
  },
  editBtn: {
    borderColor: colors.blue,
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
  mileStone: {
    color: colors.blue,
    fontFamily: fonts.bold,
    fontSize: fontSize.medium,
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
    fontFamily: fonts.light,
    fontSize: fontSize.small,
    marginTop: 3,
  },
});
