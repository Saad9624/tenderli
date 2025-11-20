import { View, Text, SafeAreaView, FlatList, ScrollView } from 'react-native';
import React, { useEffect, useState } from 'react';
import styles from './styles';
import { Loader, PostItem, ProfileHeader } from '../../../components';
import { PortfolioTab, ProfileTabs, UserHeader } from '../../../common';
import { getStatusesByUserId, globalContainer, postData, userTabs } from '../../../utils/contants';
import About from './about';
import Consultant from './consultantTab';
import { useSelector } from 'react-redux';
import { getAllStreams, getUserDetail } from '../../../api/api';

const ViewUserDetail = ({route}) => {
  const [tab, setTab] = useState(userTabs[0]?.tabHeading);
  const [isLoading,setLoading]=useState(false);
  const getTab = e => setTab(e);
  const slug = route?.params;
  const token = useSelector(state => state.CounterReducer.token);
  const [userDetail,setUserDetail]=useState(null);
  const [userPosts,setUserPost]=useState(null);
  const { connectionList } = useSelector(state => state.CounterReducer);
  const requestStatus = getStatusesByUserId(connectionList, userDetail?._id)

  useEffect(()=>{
    const getUserDetails =async ()=>{
      if(slug){
          setLoading(true)
        const result=await getUserDetail(slug,token)
        setLoading(false)
        if(result?.data?.success){
          setUserDetail(result?.data?.user)
        }
      }
    }
    getUserDetails()
  },[slug]);

  useEffect(() => {
    const getData = async () => {
      if(userDetail?._id){
        const result = await getAllStreams(userDetail?._id,'');
        setLoading(false)
        if (result?.data?.success) {
          setUserPost(result?.data?.tweets)
        }
      }
    }
    getData()
  }, [userDetail,userDetail?._id])
  
  return (
    <SafeAreaView style={globalContainer}>
      <ProfileHeader />
      {isLoading ? <Loader/>:
      <ScrollView>
        <UserHeader
          data={{
            userName: userDetail?.fullName,
            provider: userDetail?.jobTitle,
            companyName:userDetail?.companyName,
            userImage:userDetail?.profileImage,
            location:(userDetail?.city?.name || '') + ", " + (userDetail?.country?.name || ''),
            requestStatus:requestStatus,
            banner:userDetail?.banner
          }}
        />
        <ProfileTabs getTab={getTab} data={userTabs} />
        
        {tab == userTabs[0].tabHeading &&
         <About
        text={userDetail?.aboutMe || 'N/A'}
        experiences={userDetail?.experiences}
        educations={userDetail?.educations}
        talents={userDetail?.talents}
        />}
        {tab == userTabs[1]?.tabHeading && (
          <FlatList data={userPosts} 
          renderItem={({ index, item }) => {
            return(
              <PostItem
                postImageStyle={styles.postImageStyle}
                userPost
                style={styles.postItem}
                username={item.user?.fullName}
                designation={item.user?.jobTitle}
                companyname={item?.user?.companyname}
                description={item.text}
                image={item.image}
                item={item}
                showLikesAndComment={false}
                showRequestStatus={false}
              />
            )
          }} />
        )}
        {tab == userTabs[2].tabHeading && <Consultant
        data={userDetail?.service?.onlineConsultancy}
        />}
        {/* {tab == userTabs[3].tabHeading && <PortfolioTab />} */}
      </ScrollView>}
    </SafeAreaView>
  );
};
export default ViewUserDetail;
