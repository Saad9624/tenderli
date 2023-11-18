import React from 'react';
import {View, Text, Image, ImageBackground, Pressable} from 'react-native';
import styles from './styles';
import {colors, images} from '../../utils';
import {Rating} from 'react-native-ratings';
import {useNavigation} from '@react-navigation/native';

const HiringItem = ({
  image,
  jobtitle,
  detail,
  location,
  date,
  showReview,
  seeTranslation,
  showPrice,
  showUserInfo,
  position,
  showLocation,
}) => {
  const navigation = useNavigation();

  const onPress = () => navigation.navigate('JobsDetail');
  return (
    <Pressable onPress={onPress} style={styles.itemContainer}>
      {/* <Image style={styles.card} source={image}></Image> */}
      <ImageBackground style={styles.card} source={image}>
        <Pressable>
          <Image source={images.heart} style={styles.heart} />
        </Pressable>
        {showUserInfo && (
          <View style={styles.itemUserContainer}>
            <Image style={styles.itemUserImage} source={images.userSaad} />
            <View>
              <View>
                <Text style={styles.itemUser}>CEE Solutions</Text>
              </View>
              {showLocation ? (
                <Text style={styles.itemLocation}>NewYork, USA</Text>
              ) : null}
              {position ? (
                <Text style={styles.itemUserPostion}>Recruiter</Text>
              ) : null}
            </View>
          </View>
        )}
      </ImageBackground>
      <View style={styles.row}>
        <Text style={styles.hiringText}>{jobtitle}</Text>
        {showPrice ? <Text style={styles.price}>$ 561.00</Text> : null}
      </View>
      <View style={styles.row}>
        <Text style={styles.detail}>{detail}</Text>
        {seeTranslation && (
          <View style={{flex: 1.5, flexDirection: 'row'}}>
            <Image style={styles.language} source={images.languages} />
            <Text style={styles.translation}> See Translation</Text>
          </View>
        )}
      </View>
      <View style={[styles.row, {justifyContent: 'flex-start'}]}>
        <Rating
          type="custom"
          ratingColor={colors.blue}
          ratingBackgroundColor="#D1D1D6"
          imageSize={10}
          showRating={false}
          style={styles.rating}
        />
        <Text style={styles.rate}>4.5 (2)</Text>
      </View>
      <View style={[styles.row, {alignItems: 'center', marginTop: 5}]}>
        <Text style={styles.locationText}>{location}</Text>
        {showReview ? (
          <View style={styles.reviewBtn}>
            <Text style={styles.reviewText}>Review</Text>
          </View>
        ) : (
          <Text style={styles.date}>{date}</Text>
        )}
      </View>
    </Pressable>
  );
};

export default HiringItem;
