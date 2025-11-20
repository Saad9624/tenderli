import { View, Text, ImageBackground, Image, Pressable } from 'react-native';
import React from 'react';
import styles from './styles';
import { colors, fonts, images } from '../../utils';
import { useSelector } from 'react-redux';
import { getStatusesByUserId } from '../../utils/contants';

const UserHeader = ({ data }) => {

  return (
    <View style={styles.headerContainer}>
      <View>
        <Image
          source={data?.banner ? { uri: data?.banner } : images.backgroundHeader}
          style={styles.headerBackground}
        />
        <View style={styles.imageContainer}>
          {data?.userImage ? <Image
            source={data?.userImage ? { uri: data?.userImage } : images.userSaad}
            style={styles.userImage}
          /> :
            <View style={styles.letterInitial}>
              <Text style={styles.letter}>{data?.userName?.charAt(0).toUpperCase()}</Text>
            </View>}

        </View>
      </View>

      <View style={styles.nameSection}>
        <View style={styles.rowAlign}>
          <Text style={styles.userName}>{data?.userName}</Text>
          {/* {!data?.isCompany && (
            <View style={styles.level}>
              <Text style={styles.levelText}>Level 1</Text>
            </View>
          )} */}
        </View>
        {data?.isCompany ? (
          <Pressable style={styles.followBtn}>
            <Image
              style={[styles.plusBtn, { tintColor: 'white' }]}
              source={images.plus}
            />
            <Text style={styles.followText}>Follow</Text>
          </Pressable>
        ) : data?.requestStatus != 'accepted' && (
          <Pressable style={styles.connectBtn}>
            <Image style={styles.plusBtn} source={images.plus} />
            <Text style={styles.connectText}>{data?.requestStatus}</Text>
          </Pressable>
        )}
      </View>
      <Text style={styles.jobRole}>{data?.provider}</Text>
      {!data?.isCompany && <Text style={styles.company}>{data?.companyName}</Text>}

      <View style={styles.locationView}>
        <Text style={styles.location}>{data?.location}</Text>
        {/* <Text style={styles.followers}>262,333 followers</Text> */}
      </View>
    </View>
  );
};

export default UserHeader;
