import React from 'react';
import {View, Text, Image} from 'react-native';
import styles from './styles';
import {images} from '../../utils';

const ProfileHeader = ({heading, bell, centerheading, subheading,usd}) => {
  return (
    <View>
      <View style={styles.headerview}>
        <View style={styles.arrowBox}>
          <Image style={styles.imageview} source={images.backarrow} />
        </View>

        <Text style={styles.text}>{heading}</Text>
        {bell ? (
          <Image style={styles.imageview} source={images.bell} />
        ) : (
          <Image style={styles.imageview} />
        )}
              {usd && <Text style={styles.usd}>$ USD</Text>}

      </View>
      {centerheading && <Text style={styles.heading}>{centerheading}</Text>}
      {subheading && <Text style={styles.subheading}>{subheading}</Text>}

    </View>
  );
};

export default ProfileHeader;
