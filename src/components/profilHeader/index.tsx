import React from 'react';
import {View, Text, Image, Pressable} from 'react-native';
import styles from './styles';
import {images} from '../../utils';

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
}) => {
  return (
    <View>
      <View style={[styles.headerview, style]}>
        {showClose ? (
          <Pressable>
            <Image style={styles.close} source={images.close} />
          </Pressable>
        ) : (
          <View style={styles.arrowBox}>
            <Image style={styles.imageview} source={images.backarrow} />
          </View>
        )}
        <Text style={styles.text}>{heading}</Text>
        {bell && <Image style={styles.imageview} source={images.bell} />}
        {showVideoBtn && (
          <Pressable style={styles.videoBtn}>
            <Image source={images.video} style={styles.videImage} />
            <Text style={styles.videText}>Video call</Text>
          </Pressable>
        )}
        {saveBtn && (
          <Pressable style={styles.saveBtn}>
            <Text style={styles.saveText}>{btnText ? btnText : 'Save'}</Text>
          </Pressable>
        )}
        {saveAndExit && (
          <Pressable style={styles.saveAndExit}>
            <Text style={styles.saveAndExitText}>{'Save & exit'}</Text>
          </Pressable>
        )}
        {usd && <Text style={styles.usd}>$ USD</Text>}
      </View>
      {centerheading && <Text style={styles.heading}>{centerheading}</Text>}
      {subheading && <Text style={styles.subheading}>{subheading}</Text>}
    </View>
  );
};

export default ProfileHeader;
