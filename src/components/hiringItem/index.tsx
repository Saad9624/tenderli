import React from 'react';
import { View, Text, Image, ImageBackground, Pressable } from 'react-native';
import styles from './styles';
import { colors, images } from '../../utils';
import { Rating } from 'react-native-ratings';
import { useNavigation } from '@react-navigation/native';
import moment from 'moment';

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
  item,
  price,
  userName,
  showRating,
  profileImage
}) => {
  const navigation = useNavigation();

  const onPress = () => navigation.navigate('JobsDetail', { item:{
    ...item,
    jobName:item?.productName,
    description:item?.productDescription,
    isService:true,
    displayImages: item?.productImages?.map(img => ({ url: img })),
    
  }});

  return (
    <Pressable onPress={onPress} style={styles.itemContainer}>
      {/* <Image style={styles.card} source={image}></Image> */}
      <ImageBackground
        style={styles.card}
        source={image ? { uri: image } : images.DarellS}>
        <View style={styles.linear} />
        <Pressable>
          <Image source={images.heart} style={styles.heart} />
        </Pressable>
        {showUserInfo && (
          <View style={styles.itemUserContainer}>
         {profileImage ?
            <Image style={styles.itemUserImage} source={profileImage?{uri:profileImage}: images.userSaad} />:
            <View style={styles.letterInitial}>
            <Text style={styles.letter}>{userName?.charAt(0).toUpperCase()}</Text>
          </View>}
            <View>
              <View>
                <Text style={styles.itemUser}>{userName}</Text>
              </View>
              {showLocation ? (
                <Text style={styles.itemLocation}>{item.location}</Text>
              ) : null}
              {position ? (
                <Text style={styles.itemUserPostion}>Recruiter</Text>
              ) : null}
            </View>
          </View>
        )}
      </ImageBackground>
      <View style={styles.row}>
     {jobtitle ?   <Text style={styles.hiringText}>{jobtitle}</Text>:null}
        {showPrice ? <Text style={styles.price}>{price}</Text> : null}
      </View>
      <View style={styles.row}>
       {detail &&  <Text numberOfLines={3} style={styles.detail}>{detail}</Text>}
        {seeTranslation && (
          <View style={{ flex: 1.5, flexDirection: 'row' }}>
            <Image style={styles.language} source={images.languages} />
            <Text style={styles.translation}> See Translation</Text>
          </View>
        )}
      </View>
   {showRating &&   <View style={[styles.row, { justifyContent: 'flex-start' }]}>
        <Rating
          type="custom"
          ratingColor={colors.blue}
          ratingBackgroundColor="#D1D1D6"
          imageSize={10}
          showRating={false}
          style={styles.rating}
        />
        <Text style={styles.rate}>4.5 (2)</Text>
      </View>}
      <View style={[styles.row, { alignItems: 'flex-start', marginTop: 8 }]}>
        <Text style={styles.locationText}>{location}</Text>
        {showReview ? (
          <View style={styles.reviewBtn}>
            <Text style={styles.reviewText}>Review</Text>
          </View>
        ) : (
          <Text style={styles.date}>{moment(date).format('DD, MMM YYYY')}</Text>
        )}
      </View>
    </Pressable>
  );
};

export default HiringItem;
