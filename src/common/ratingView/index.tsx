import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';
import {Rating} from 'react-native-ratings';
import {colors, fonts, images} from '../../utils';
import fontSize from '../../utils/fontSize';

const RatingView = ({heading}) => {
  const [rating, setRating] = useState(0);

  const handleRatingPress = selectedRating => {
    setRating(selectedRating);
  };

  return (
    <View style={{marginHorizontal: 20, marginTop: 10, marginBottom: 25}}>
      <Text style={styles.heading}>{heading}</Text>
      <CustomRating
        rating={rating}
        maxRating={5}
        onRatingPress={handleRatingPress}
      />

      {/* <Rating
        type="custom"
        ratingImage={images.sendMsg}
        ratingColor="#3498db"
        ratingBackgroundColor="#c8c7c8"
        ratingCount={10}
        imageSize={30}
        starContainerStyle={{margin: 10}}
        // onFinishRating={this.ratingCompleted}
        style={{paddingVertical: 10}}
      /> */}
    </View>
  );
};

export default RatingView;

const CustomRating = ({rating, maxRating, onRatingPress}) => {
  const starArray = Array.from({length: maxRating}, (_, index) => index + 1);

  return (
    <View style={styles.container}>
      {starArray.map(star => (
        <TouchableOpacity key={star} onPress={() => onRatingPress(star)}>
          <Image
            style={{width: 35, height: 35, marginRight: 15}}
            source={star <= rating ? images.filledStar : images.unfilledStar}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    alignSelf: 'center',
    marginTop: 25,
  },
  heading: {
    color: 'black',
    fontFamily: fonts.regular,
    fontSize: fontSize.small,
    lineHeight: 22,
  },
  rating: {
    marginTop: 20,
  },
});
