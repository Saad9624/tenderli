import React from 'react';
import {View, Text} from 'react-native';
import styles from './styles';

const UserBottomTab = ({text, back, addtab, backgroundcolor}) => {
  return (
    <View style={styles.tabview}>
      {back && <Text style={styles.back}>{back}</Text>}
      {addtab && (
        <View style={styles.addtab}>
          <Text style={styles.addmore}>Add More</Text>
        </View>
   
      )}
      <View style={[styles.nexttab, {backgroundColor: backgroundcolor}]}>
        <Text style={styles.next}>{text}</Text>
      </View>
    </View>
  );
};

export default UserBottomTab;
