import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import React from 'react';
import {colors, fonts, images} from '../../../../utils';
import fontSize from '../../../../utils/fontSize';

const MilestoneDelivery = () => {
  const MilestoneOption = ({heading, dropDownValue, inputValue}) => {
    return (
      <View style={styles.eachRow}>
        <Text style={styles.optionText}>{heading}</Text>
        {inputValue ? (
          <TextInput
            placeholderTextColor={'#828282'}
            placeholder={inputValue}
            style={styles.dropDownArea}
          />
        ) : (
          <Pressable style={styles.dropDownArea}>
            <Text style={styles.dropDownValue}>{dropDownValue}</Text>
            <Image style={styles.dropDown} source={images.downArrow} />
          </Pressable>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.rowJustfied}>
        <Text style={styles.mileStone}>Milestones</Text>

        <View style={styles.row}>
          <Image source={images.addCircle} style={styles.addCircle} />
          <Text style={styles.addMilestone}>Add a Milestone</Text>
        </View>
      </View>
      <MilestoneOption
        heading="1st Milestone"
        inputValue="Name the milestone"
      />
      <MilestoneOption heading="Duration" dropDownValue="$ 50" />
      <MilestoneOption heading="Currency" dropDownValue="2 Days" />
      <MilestoneOption heading="Price" dropDownValue="$ 200.00" />
    </View>
  );
};

export default MilestoneDelivery;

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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    backgroundColor: '#F5F5F5',
  },
  optionText: {
    flex: 1.5,
    fontFamily: fonts.regular,
    color: 'black',
    fontSize: fontSize.small,
  },
  dropDownArea: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    marginVertical: 7.5,
    flex: 1,
    justifyContent: 'space-between',
    borderRadius: 5,
    backgroundColor: 'white',
    fontSize: fontSize.small,
    fontFamily: fonts.regular,
  },
  dropDownValue: {
    color: '#828282',
    fontFamily: fonts.regular,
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
  },
});
