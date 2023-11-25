import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {colors, fonts, images} from '../../utils';
import fontSize from '../../utils/fontSize';
import {Rating} from 'react-native-ratings';
import {navigate} from '../../navigation/navigationService';

const UserNameView = () => {
  return (
    <Pressable onPress={navigate('ViewUserDetail')} style={styles.container}>
      <View style={styles.row}>
        <View style={styles.imageView}>
          <Image style={styles.userImage} source={images.userSaad} />
          <Image style={styles.logo} source={images.tLogo}></Image>
        </View>
        <View>
          <Text style={styles.userName}>Saad Khaliq</Text>
          <View style={styles.row}>
            <Rating
              type="custom"
              ratingColor={colors.blue}
              ratingBackgroundColor="#D1D1D6"
              imageSize={10}
              showRating={false}
              style={styles.rating}
              starContainerStyle={{width: 300, justifyContent: 'space-between'}}
            />
            <Text style={styles.rate}>4.5 (2)</Text>
          </View>
        </View>
      </View>

      <View>
        <Text style={styles.price}>$ 40</Text>
        <Text style={styles.perMonth}>/ per month</Text>
      </View>
    </Pressable>
  );
};

export default UserNameView;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rating: {
    alignSelf: 'flex-start',
    marginTop: 5,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 2,
  },
  userImage: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
    borderRadius: 25,
  },
  userName: {
    fontFamily: fonts.semiBold,
    color: 'black',
    fontSize: fontSize.medium,
  },
  price: {
    fontFamily: fonts.extraBold,
    color: colors.blue,
    fontSize: fontSize.xlarge,
    alignSelf: 'flex-end',
  },
  perMonth: {
    fontFamily: fonts.semiBold,
    color: '#717171',
    fontSize: fontSize.mini,
    marginTop: 2,
  },
  rate: {
    fontFamily: fonts.regular,
    color: 'black',
    fontSize: fontSize.mini,
    marginTop: 3,
    marginLeft: 5,
  },
  logo: {
    position: 'absolute',
    width: 20,
    height: 20,
    resizeMode: 'contain',
    right: -5,
    top: -5,
  },
  imageView: {
    marginRight: 10,
  },
});
