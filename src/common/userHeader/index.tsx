import {View, Text, ImageBackground, Image, Pressable} from 'react-native';
import React from 'react';
import styles from './styles';
import {images} from '../../utils';

const UserHeader = () => {
  return (
    <View style={styles.headerContainer}>
      <View>
        <Image
          source={images.backgroundHeader}
          style={styles.headerBackground}
        />
        <View style={styles.imageContainer}>
          <Image source={images.userSaad} style={styles.userImage} />
        </View>
      </View>

      <View style={styles.nameSection}>
        <View style={styles.rowAlign}>
          <Text style={styles.userName}>Saad Khaliq</Text>
          <View style={styles.level}>
            <Text style={styles.levelText}>Level 1</Text>
          </View>
        </View>
        <Pressable style={styles.connectBtn}>
          <Image style={styles.plusBtn} source={images.plus} />
          <Text style={styles.connectText}>Connect</Text>
        </Pressable>
      </View>
      <Text style={styles.jobRole}>Project Resource Manager</Text>
      <Text style={styles.company}>CEE Solutions</Text>

      <View style={styles.locationView}>
        <Text style={styles.location}>Karachi, Pakistan</Text>
        <Text style={styles.followers}>262,333 followers</Text>
      </View>
    </View>
  );
};

export default UserHeader;
