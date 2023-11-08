import React from 'react';
import {View, Text, Image, SafeAreaView} from 'react-native';
import styles from './styles';
import {colors, images} from '../../utils';
import {FlatList} from 'react-native';

const Comment = [
  {
    image: images.like,
    text: 'Liked',
  },

  {
    image: images.Messageicon,
    text: 'Comment',
  },
  {
    image: images.repost,
    text: 'Repost',
  },
  {
    image: images.Send,
    text: 'Send',
  },
];

const renderItem = ({item, index}) => {
  return (
    <View
      key={item.text}
      style={[
        styles.commentView,
        {
          justifyContent: index > 1 ? 'flex-end' : 'flex-start',
        },
      ]}>
      <Image style={styles.likeimage} source={item.image}></Image>
      <Text
        style={[
          styles.like,
          {
            color: index == 0 ? colors.blue : '#828282',
          },
        ]}>
        {item.text}
      </Text>
    </View>
  );
};

const PostItem = ({
  username,
  designation,
  companyname,
  description,
  image,
  connect,
  style,
  userPost,
  postImageStyle,
}) => {
  return (
    <View style={[styles.itemContainer, style]}>
      <View style={styles.userView}>
        <View
          style={{
            flexDirection: 'row',
          }}>
          <Image style={styles.userimage} source={images.userSaad}></Image>
          <View>
            <View style={styles.row}>
              <Text style={styles.username}>{username}</Text>
              <View style={styles.levelview}>
                <Text style={styles.level}>Level 1</Text>
              </View>
            </View>
            {designation ? (
              <Text style={styles.userdesignation}>{designation}</Text>
            ) : null}
            {userPost && (
              <Text style={[styles.userdesignation, {color: '#828282'}]}>
                {'Technical Recruiter'}
              </Text>
            )}
            {!userPost && (
              <View style={styles.companyView}>
                <Text style={styles.ceetext}>{companyname}</Text>
                <Image
                  style={styles.conectimage}
                  source={images.arrowupright}></Image>
              </View>
            )}
          </View>
        </View>

        {connect && (
          <View style={{flexDirection: 'row'}}>
            <Image
              style={styles.conectimage}
              source={images.ProfileAdd}></Image>
            <Text style={styles.conecttext}>{connect}</Text>
          </View>
        )}
        {userPost && <Text style={styles.monthAgo}>{'2 months ago'}</Text>}
      </View>
      <Text style={styles.description}>{description}</Text>
      {!userPost && (
        <View style={styles.languageview}>
          <Image style={styles.language} source={images.languages}></Image>
          <Text style={styles.languagetext}>See Translation</Text>
        </View>
      )}
      <Image
        style={[styles.workplaceimage, postImageStyle]}
        source={image}></Image>
      <View style={styles.likeview}>
        <Text style={styles.liketext}>31 Liked</Text>
        <View style={styles.row}>
          <Text style={styles.liketext}>4 Comments</Text>
          <Image style={styles.dotimage} source={images.dot}></Image>
          <Text style={styles.liketext}>2 Repost</Text>
        </View>
      </View>

      <FlatList renderItem={renderItem} data={Comment} numColumns={4} />
    </View>
  );
};

export default PostItem;
