import React, { useEffect, useState } from 'react';
import styles from './styles';
import { SafeAreaView, ScrollView, View, Image, Text, KeyboardAvoidingView, TextInput, Platform, TouchableOpacity, ActivityIndicator } from 'react-native';
import { images } from '../../../utils';
import { ProfileHeader, ReviewDetail } from '../../../components';
import { FlatList } from 'react-native';
import { REviewData } from '../../../utils/contants';
import { useSelector } from 'react-redux';
import { postComment } from '../../../api/api';


const Reviews = ({ route }) => {
  const user = useSelector(state => state?.CounterReducer?.user);
  const token = useSelector(state => state?.CounterReducer?.token);
  const item = route?.params;
  const [isLoading,setLoading]=useState(false);
  const [allComments,setComments]=useState(null);

  useEffect(()=>{
    if(route.params.comments?.length){
      setComments(route.params.comments)
    }
  },[route.params,route.params?.comments])
  
  const [body, setBody] = useState({
    text: "",
    userId: user?._id,
    isCompany: false,
    tweetId:item?.tweetId
  });


  const handleSend = async()=>{
    if(body?.text == "") return alert('Add Comment')
      setLoading(true)
    const result = await postComment(body,item?.tweetId,token);
    setLoading(false)
    if(result?.data?.comments?.length){
      setComments(result?.data?.comments);
      setBody({
        ...body,
        text:''
      })
    }
  }

  return (
    <SafeAreaView style={styles.pageView}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={80} // adjust based on header height
      >
        <View style={{ flex: 1 }}>
          <ProfileHeader showClose />

          {/* <View style={styles.row}>
            <Image style={styles.ratingstar} source={images.ratingstar} />
            <Text style={styles.ratingText}>4.94 · 17 Reviews</Text>
          </View> */}

          {allComments?.length === 0 && (
            <View style={styles.noCommentsWrapper}>
              <Text style={styles.noCommentsText}>No Comments</Text>
            </View>
          )}

          <FlatList
            data={allComments}
            renderItem={renderItem}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={{ paddingBottom: 80 }}
          />
        </View>

        <View style={styles.commentBoxContainer}>
          <TextInput
            style={styles.commentInput}
            placeholder="Add a comment..."
            value={body.text}
            onChangeText={(text)=>setBody({
              ...body,
              text
            })}
          />
          <TouchableOpacity onPress={handleSend} style={styles.sendButton}>
         {isLoading ? <ActivityIndicator color={'white'} />:   <Text style={{ color: '#fff' }}>Send</Text>}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );

  return (
    <SafeAreaView style={styles.pageView}>
      <ProfileHeader showClose />
      <ScrollView>
        <View style={styles.row}>
          <Image style={styles.ratingstar} source={images.ratingstar} />
          <Text style={styles.ratingText}>4.94 . 17 Reviews</Text>
        </View>
        <FlatList data={REviewData} renderItem={renderItem} />
      </ScrollView>
    </SafeAreaView>
  );
};



export default Reviews;


const renderItem = ({ item }) => {

  return (
    <ReviewDetail
      username={item.userId.fullName}
      userimage={item.userId.profileImage}
      date={item.createdAt}
      details={item?.text}
      image={item.image}
      translate={item.translate}
    />
  );
};
