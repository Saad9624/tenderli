import {View, Text, ImageBackground, Image, Pressable} from 'react-native';
import React from 'react';
import styles from './styles';
import {images} from '../../utils';

const UserHeader = ({data}) => {
  return (
    <View style={styles.headerContainer}>
      <View>
        <Image
          source={data?.image ? data?.image : images.backgroundHeader}
          style={styles.headerBackground}
        />
        <View style={styles.imageContainer}>
          <Image
            source={data?.userImage ? data?.userImage : images.userSaad}
            style={styles.userImage}
          />
        </View>
      </View>

      <View style={styles.nameSection}>
        <View style={styles.rowAlign}>
          <Text style={styles.userName}>{data?.userName}</Text>
          {!data?.isCompany && (
            <View style={styles.level}>
              <Text style={styles.levelText}>Level 1</Text>
            </View>
          )}
        </View>
        {data?.isCompany ? (
          <Pressable style={styles.followBtn}>
            <Image
              style={[styles.plusBtn, {tintColor: 'white'}]}
              source={images.plus}
            />
            <Text style={styles.followText}>Follow</Text>
          </Pressable>
        ) : (
          <Pressable style={styles.connectBtn}>
            <Image style={styles.plusBtn} source={images.plus} />
            <Text style={styles.connectText}>Connect</Text>
          </Pressable>
        )}
      </View>
      <Text style={styles.jobRole}>{data?.provider}</Text>
      {!data?.isCompany && <Text style={styles.company}>CEE Solutions</Text>}

      <View style={styles.locationView}>
        <Text style={styles.location}>Karachi, Pakistan</Text>
        <Text style={styles.followers}>262,333 followers</Text>
      </View>
    </View>
  );
};

export default UserHeader;
