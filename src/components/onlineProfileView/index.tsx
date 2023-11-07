import {StyleSheet, Text, View, Switch} from 'react-native';
import React, {useState} from 'react';
import {colors, fonts} from '../../utils';
import fontSize from '../../utils/fontSize';

const OnlineView = () => {
  const [isEnabled, setIsEnabled] = useState(true);
  const toggleSwitch = () => setIsEnabled(previousState => !previousState);

  return (
    <View style={styles.onlineProfile}>
      <Text style={styles.onlineProfileText}>Show online profiles</Text>

      <Switch
        style={{transform: [{scaleX: 0.86}, {scaleY: 0.8}]}}
        trackColor={{false: '#767577', true: '#f5f5f5'}}
        thumbColor={isEnabled ? '#d9d9d9' : colors.blue}
        ios_backgroundColor="#d3d3d3s"
        onValueChange={toggleSwitch}
        value={isEnabled}
      />
    </View>
  );
};

export default OnlineView;

const styles = StyleSheet.create({
  onlineProfile: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginTop: 10,
  },
  onlineProfileText: {
    color: 'black',
    fontFamily: fonts.light,
    fontSize: fontSize.small,
  },
});
