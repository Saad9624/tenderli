import React, {useState} from 'react';
import {View, Text, Image, Pressable} from 'react-native';
import styles from './styles';
import {images} from '../../utils';

const JobRequest = ({mainText, subText, onPressCategory}) => {
  const [dropdown, setVisilitiy] = useState(false);

  const onPress = () => setVisilitiy(!dropdown);
  const onFollow = () => {
    onPress();
    onPressCategory();
  };
  return (
    <View>
      <View style={styles.jobrequestView}>
        <View style={{alignItems: 'center'}}>
          <Text style={styles.jobrequesttext}>{mainText}</Text>
          <Text style={styles.subtext}>{subText}</Text>
        </View>
        <Pressable onPress={onPress} style={styles.categoryView}>
          <Text style={styles.categorytext}>Choose Category</Text>
          <Image style={styles.arrowimage} source={images.DownArrowkey}></Image>
        </Pressable>
      </View>
      {dropdown && (
        <View style={styles.subCategoryDropDown}>
          <View style={styles.subCatContainer}>
            <Text>Choose Sub-Categories</Text>
            <Image source={images.helpcircle} style={styles.helpCircle} />
          </View>
          {[
            'Sub Category 1',
            'Sub Category 2',
            'Sub Category 3',
            'Sub Category 4',
            'Sub Category 5',
          ].map(res => {
            return (
              <View key={res} style={styles.categoryRow}>
                <Text style={styles.categoryText}>{res}</Text>
                <Pressable onPress={onFollow} style={styles.followBtn}>
                  <Text style={styles.followText}>Follow</Text>
                </Pressable>
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
};

export default JobRequest;
