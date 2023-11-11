import {Pressable, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {colors, fonts} from '../../utils';
import fontSize from '../../utils/fontSize';

const Option = ({option, optionDes, onPress, offerMode}) => {
  return (
    <Pressable onPress={onPress} style={styles.optionView}>
      <View
        style={[
          styles.checkBox,
          {
            borderWidth: offerMode == option ? 6 : 1,
            borderColor: offerMode == option ? colors.blue : '#BFBFBF',
          },
        ]}
      />
      <Text style={styles.option}>{option}:</Text>
      <Text style={styles.optionDetail}>{optionDes}</Text>
    </Pressable>
  );
};

export default Option;

const styles = StyleSheet.create({
  option: {
    color: 'black',
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
  },
  optionDetail: {
    color: '#828282',
    fontFamily: fonts.regular,
    fontSize: fontSize.small,
    marginLeft: 5,
  },
  optionView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginVertical: 8,
  },
  checkBox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: '#BFBFBF',
    borderRadius: 10,
    marginRight: 10,
  },
});
