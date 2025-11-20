import { View, Text, SafeAreaView, FlatList } from 'react-native';
import React, { useEffect, useState } from 'react';
import styles from './styles';
import { Loader, PostItem, ProfileHeader } from '../../../components';
import { ProfileTabs, UserHeader } from '../../../common';
import { companyTabs, postData } from '../../../utils/contants';
import About from './about';
import Consultant from './services';
import Rentals from './rentals';
import { images } from '../../../utils';
import { useSelector } from 'react-redux';
import { getAllStreams, getAllStreamsForCompany, getCompanyDetail, getCompanyServices } from '../../../api/api';

const ViewUserDetail = ({route}) => {
  const [tab, setTab] = useState(companyTabs[0].tabHeading);
  const slug = route?.params;
  const token = useSelector(state => state.CounterReducer.token);
  const [companyDetail,setCompanyDetail]=useState(null);
  const [companyPosts,setCompanyPosts]=useState(null);
  const [isLoading,setLoading]=useState(false);
  const [services,setServices]=useState(null);

  const getTab = e => setTab(e);
  useEffect(()=>{
    const getUserDetails =async ()=>{
      if(slug){
          setLoading(true)
        const result=await getCompanyDetail(slug,token)
        setLoading(false)
        if(result?.data?.success){
          setCompanyDetail(result?.data?.company)
        }
      }
    }
    getUserDetails()
  },[slug]);


  useEffect(() => {
    const getData = async () => {
      if(companyDetail?._id){
        const result = await getAllStreamsForCompany(companyDetail?._id,'');
        setLoading(false)
        if (result?.data?.success) {
          setCompanyPosts(result?.data?.tweets)
        }

        const allServices = await getCompanyServices(companyDetail?._id);
        if(allServices?.data?.success){
          setServices(allServices?.data?.services)
        }
      }
    }
    getData()
  }, [companyDetail,companyDetail?._id])



  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ProfileHeader />
      {isLoading ? <Loader />:
      <>
      
      <UserHeader
        data={{
          banner: companyDetail?.banner,
          userImage: companyDetail?.companyImage,
          isCompany: true,
          provider: companyDetail?.industry,
          userName: companyDetail?.companyName,
        }}
      />
      <ProfileTabs getTab={getTab} data={companyTabs} />
      {tab == companyTabs[0].tabHeading && 
      <About
      awards={companyDetail?.awards}
        text={companyDetail?.aboutCompany || 'N/A'}
        companySize={companyDetail?.companySize}
      />}
      {tab == companyTabs[1].tabHeading && (
        <FlatList data={companyPosts} 
        renderItem={({ item }) => (
          <PostItem
            postImageStyle={styles.postImageStyle}
            userPost
            item={item}
            style={styles.postItem}
            username={companyDetail?.companyName}
            designation={companyDetail?.industry}
            companyname={item?.companyname}
            description={item?.text}
            image={item?.image}
            isCompany={false}
          />
        )} />
      )}
      {tab == companyTabs[2].tabHeading && <Consultant data={services} />}
      {/* {tab == companyTabs[3].tabHeading && <Rentals />} */}
      </>}
    </SafeAreaView>
  );
};

export default ViewUserDetail;
