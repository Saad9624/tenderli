import React from 'react';
import {View, Text} from 'react-native';
import styles from './styles';
import {data} from './constant';



const StepCount = () => {
    return (
      <View style={{flexDirection: 'row', margin: 20}}>
        {data.map(item => {
          return (
            <View style={styles.stepCountView}>
              <View>
                <View style={styles.circle}>
                  <Text style={styles.numbers}>{item?.numbers}</Text>
                </View>
                <Text style={styles.text}>{item.text}</Text>
              </View>
  
              {item.numbers != 6 && <View style={styles.line} />}
            </View>
          );
        })}
      </View>
    );
  };
  
  export default StepCount;