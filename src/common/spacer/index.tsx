import {StyleSheet, Text, View} from 'react-native';
import React from 'react';

type Prop = {
  spacing?: any;
};
const Spacer = ({spacing}: Prop) => {
  return <View style={{marginVertical: spacing ? spacing : 20}} />;
};

export default Spacer;
