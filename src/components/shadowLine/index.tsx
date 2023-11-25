import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const GradientLineWithBlurAndShadow = () => {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['rgba(0, 0, 0, 0.2)', 'rgba(0, 0, 0, 0.2)']}
        style={styles.gradient}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gradient: {
    height: 2, // Adjust the height of your line
    width: '80%', // Adjust the width of your line
    borderRadius: 5, // Optional: Adjust the border radius for a rounded line
  },
});

export default GradientLineWithBlurAndShadow;
