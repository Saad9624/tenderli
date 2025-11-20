import React, { useState } from 'react';
import { View, Text, Image, SafeAreaView, Pressable, Animated, Easing, ActivityIndicator, TouchableOpacity } from 'react-native';
import styles from './styles';
import { colors, images } from '../../utils';
import { FlatList } from 'react-native';
import { navigate } from '../../navigation/navigationService';
import { useSelector } from 'react-redux';
import { likeStream, sendConnectionRequest, unlikeStream } from '../../api/api';
import { useNavigation } from '@react-navigation/native';
import { getStatusesByUserId, userIdExists } from '../../utils/contants';
import moment from 'moment';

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
  item,
  index,
  fetchAllConnections,
  showLikesAndComment,
  showRequestStatus
}) => {

  const user = useSelector(state => state?.CounterReducer?.user);
  const userId = user?._id;
  const navigation = useNavigation();
  const token = useSelector(state => state.CounterReducer.token);
  const [isConnectLoading, setConnectLoading] = useState(false);
  const { connectionList } = useSelector(state => state.CounterReducer);

  const [likes, setLikes] = useState(item?.likes || []);
  const [isLiked, setIsLiked] = useState(likes.includes(userId));
  const [likeInProgress, setLikeInProgress] = useState(false); // Prevent spam


  const scaleAnim = useState(new Animated.Value(1))[0];

  const animateLike = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.3,
        duration: 150,
        easing: Easing.ease,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 150,
        easing: Easing.ease,
        useNativeDriver: true,
      }),
    ]).start();
  };


  const toggleLike = async () => {
    if (likeInProgress) return;
    setLikeInProgress(true);
    const updatedLikes = isLiked
      ? likes.filter(id => id !== userId)
      : [...likes, userId];

    setLikes(updatedLikes);
    setIsLiked(!isLiked);
    animateLike();

    try {
      if (!isLiked) {
        await likeStream({ userId }, item._id);
      } else {
        await unlikeStream({ userId }, item._id);
      }
    } catch (error) {
      setLikes(likes);
      setIsLiked(isLiked);
      console.error('Like/Unlike failed', error);
    } finally {
      setLikeInProgress(false);
    }
  };

  const requestStatus = getStatusesByUserId(connectionList, item?.user?._id)

  const connectUser = async () => {
    setConnectLoading(true)
    const result = await sendConnectionRequest({
      recipientId: item?.user?._id,
      requesterId: userId
    }, token);
    setConnectLoading(false);
    if (result?.data) {
      alert(result?.data?.message)
      fetchAllConnections()
    }
  }

  const isCompany = item?.isCompany;
  const [showMore, setShowMore] = useState(false);

  return (
    <View style={[styles.itemContainer, style]}>
      <View style={styles.userView}>
        <Pressable
          // onPress={()=>console.log("item",item)}
          onPress={() => {
            if (isCompany) {
              navigation.navigate("CompanyDetail", item?.author?.slug)
            }
            else {
              navigation.navigate("ViewUserDetail", item?.user?.slug)
            }
          }}
          // onPress={navigate(index == 1 ? 'CompanyDetail' : 'ViewUserDetail')}
          style={{
            flexDirection: 'row',
            alignItems: 'center'
          }}>
          {item?.user?.profileImage ?
            <Image style={styles.userimage} source={image ? { uri: image } : item?.logo}></Image> :
            <View style={styles.letterInitial}>
              <Text style={styles.letter}>{username?.charAt(0).toUpperCase()}</Text>
            </View>}
          <View>
            <View style={styles.row}>
              <Text style={styles.username}>{username}</Text>
            </View>
            {(designation) ? (
              <Text style={styles.userdesignation}>{designation}</Text>
            ) : null}
            {companyname ? (
              <View style={styles.companyView}>
                <Text style={styles.ceetext}>{companyname}</Text>
                <Image
                  style={styles.conectimage}
                  source={images.arrowupright}></Image>
              </View>
            ) : null}
          </View>
        </Pressable>

        {(requestStatus == 'pending' || requestStatus == 'Connect') && showRequestStatus ? (
          <Pressable disabled={requestStatus == 'pending'} onPress={connectUser} style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
            {isConnectLoading ? <ActivityIndicator style={{ marginRight: 5 }} /> :
              <Image
                style={styles.conectimage}
                source={images.ProfileAdd}></Image>}
            <Text style={styles.conecttext}>{requestStatus}</Text>
          </Pressable>
        ) : <Text style={styles.monthAgo}>{moment(item?.createdAt).startOf('day').fromNow()}</Text>}


      </View>
      {description ? (
        <View style={{marginBottom:16}}>
          <Text
            style={styles.description}
            numberOfLines={showMore ? undefined : 3}
          >
            {description}
          </Text>

          {description.length > 100 && ( // Show toggle only if text is long enough
            <TouchableOpacity onPress={() => setShowMore(!showMore)}>
              <Text style={styles.toggleText}>
                {showMore ? 'Show less' : 'Show more'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      ) : null}

      {/* {!userPost && (
        <View style={styles.languageview}>
          <Image style={styles.language} source={images.languages}></Image>
          <Text style={styles.languagetext}>See Translation</Text>
        </View>
      )} */}
      {image && <Image
        style={[styles.workplaceimage, postImageStyle]}
        source={{ uri: image }}></Image>}
      <View style={styles.likeview}>
        <Text style={styles.liketext}>{likes.length} Liked</Text>
        <View style={styles.row}>
          <Text style={styles.liketext}>{item?.comments?.length} Comments</Text>
          {/* <Image style={styles.dotimage} source={images.dot}></Image>
          <Text style={styles.liketext}>2 Repost</Text> */}
        </View>
      </View>

      {showLikesAndComment &&
        <View style={styles.commentLikesView}>
          <Pressable
            onPress={toggleLike}
            style={styles.commentView}>
            <Animated.Image
              style={[styles.likeimage, { transform: [{ scale: scaleAnim }] }]}
              source={isLiked ? images.like : images.like}
            />
            {/* <Image style={styles.likeimage} source={images.like}></Image> */}
            <Text style={[styles.like, { color: isLiked ? '#007AFF' : '#000' }]}>
              {isLiked ? 'Liked' : 'Like'}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => navigation.navigate('Reviews', { comments: item.comments, tweetId: item?._id })}
            style={styles.commentView}>
            <Image style={styles.likeimage} source={images.Messageicon}></Image>
            <Text
              style={styles.like}>
              {'Comment'}
            </Text>
          </Pressable>

          <Pressable
            style={
              styles.commentView}>
            <Image style={styles.likeimage} source={images.sendMsg}></Image>
            <Text
              style={styles.like}>
              {'Send'}
            </Text>
          </Pressable>
        </View>}

      {/* <FlatList renderItem={renderItem} data={Comment} numColumns={4} /> */}
    </View>
  );
};

export default PostItem;
