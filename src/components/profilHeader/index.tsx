import React from 'react';
import {View, Text, Image, Pressable, TouchableOpacity} from 'react-native';
import styles from './styles';
import {images} from '../../utils';
import {useNavigation} from '@react-navigation/native';
import {hitSlop} from '../../utils/contants';
import {navigate} from '../../navigation/navigationService';

const ProfileHeader = ({
  heading,
  bell,
  centerheading,
  subheading,
  style,
  showClose,
  showVideoBtn,
  saveBtn,
  btnText,
  saveAndExit,
  usd,
  showBottomBorder,
  isEdit,
  onEditRoute,
  onSavePress,
}) => {
  const navigation = useNavigation();
  const goBack = () => navigation.goBack();
  return (
    <View>
      <View
        style={[
          styles.headerview,
          style,
          {
            borderBottomWidth: showBottomBorder ? 1 : 0,
          },
        ]}>
        {showClose ? (
          <Pressable onPress={goBack}>
            <Image style={styles.close} source={images.close} />
          </Pressable>
        ) : (
          <TouchableOpacity onPress={goBack} style={styles.arrowBox}>
            <Image style={styles.imageview} source={images.backarrow} />
          </TouchableOpacity>
        )}
        <Text style={styles.text}>{heading}</Text>
        {bell ? (
          <Image style={styles.imageview} source={images.bell} />
        ) : showVideoBtn ? (
          <Pressable style={styles.videoBtn}>
            <Image source={images.video} style={styles.videImage} />
            <Text style={styles.videText}>Video call</Text>
          </Pressable>
        ) : saveBtn ? (
          <Pressable onPress={onSavePress} style={styles.saveBtn}>
            <Text style={styles.saveText}>{btnText ? btnText : 'Save'}</Text>
          </Pressable>
        ) : isEdit ? (
          <Pressable
            hitSlop={hitSlop}
            onPress={navigate(onEditRoute ? onEditRoute : 'EditProfileInfo')}>
            <Text style={styles.edit}>Edit</Text>
          </Pressable>
        ) : saveAndExit ? (
          <Pressable style={styles.saveAndExit}>
            <Text style={styles.saveAndExitText}>{'Save & exit'}</Text>
          </Pressable>
        ) : usd ? (
          <Text style={styles.usd}>$ USD</Text>
        ) : (
          <Image style={styles.imageview} source={images.bell} />
        )}
        {}
      </View>
      {centerheading && <Text style={styles.heading}>{centerheading}</Text>}
      {subheading && <Text style={styles.subheading}>{subheading}</Text>}
    </View>
  );
};

export default ProfileHeader;
