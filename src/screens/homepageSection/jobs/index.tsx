import React, { useEffect, useState } from 'react';
import styles from './styles';
import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { colors, fonts, images } from '../../../utils';
import HomePageHeader from '../../../components/searchBar';
import Tab from '../../../components/tab';
import HomeJobsPortal from '../../../components/homeJobsPortal';
import { JobRequest, JobCategories, HiringItem, Loader } from '../../../components';
import { data } from './constant';
import { FlatList } from 'react-native';
import fontSize from '../../../utils/fontSize';
import { useNavigation } from '@react-navigation/native';
import { getAllJobsByFilter, getSubCategories } from '../../../api/api';

const Jobs = () => {
  const navigation = useNavigation();
  const [jobType, setJobType] = useState('jobRequests');
  const [isLoading, setLoading] = useState(false);
  const [allJobs, setJobs] = useState(null);
  const [subCategories, setSubCategories] = useState([]);
  const [categoryId, setCategoryID] = useState('');

  useEffect(() => {
    getSubCategoriesData('Job-requests', 'jobRequests')
  }, [])

  const getSubCategoriesData = async (category, jobType) => {
    setLoading(true)
    const result = await getSubCategories(category);
    // console.log(`get Subcategories of ${jobType}`, result?.data?.categories?.length);

    setLoading(false)
    if (result?.data?.categories?.length) {
      setSubCategories(result?.data?.categories);
      if (result?.data?.categories?.length) {
        getJob(jobType, result?.data?.categories[0]?._id);
      }
      else {
        setJobs(null);

      }
    }

  }

  const getJob = async (jobType, categoryId) => {
    setLoading(true)
    const result = await getAllJobsByFilter(jobType, 10, '', categoryId);
    console.log(jobType, result?.data?.jobs?.length);
    setLoading(false)
    if (result?.data?.jobs?.length) {
      setJobs(result?.data?.jobs);
    }
    else {
      setJobs(null)
    }
  }

  const handleOnMap = () => navigation.navigate('Maps');

  return (
    <SafeAreaView style={styles.pageView}>
      <HomeJobsPortal
        getSelectedTab={(e) => {
          if (e?.jobs == "Job Requests") {
            getSubCategoriesData('Job-requests', 'jobRequests')
            setJobType('jobRequests')
            setJobs(null)
            setSubCategories([])

          }
          else if (e?.jobs == "Rental Requests") {
            getSubCategoriesData('Rental-requests', 'rentalRequests')
            setJobType('rentalRequests')
            setJobs(null)
            setSubCategories([])
          }
          else {
            getSubCategoriesData('Purchase-requests', 'purchaseRequests')
            setJobType('purchaseRequests')
            setJobs(null)
            setSubCategories([])
          }
        }}
      />

      <JobCategories
        selectedCategoryId={categoryId}
        data={subCategories}
        getSelectedCategory={e => {
          console.log("");

          getJob(jobType, e?._id);
        }}
      />

      {/* <JobRequest mainText="Job Requests" subText="07 Sub-Categories" /> */}
      {isLoading ? <Loader /> :
        <>
          {!allJobs?.length ? <View style={styles.noJobsView}>
            <Text style={styles.noJobs}>No Jobs found</Text>
          </View> :
            <FlatList
              contentContainerStyle={{ paddingBottom: 100 }}
              style={{ zIndex: -121323 }}
              data={allJobs}
              renderItem={({ item }) => (
                <HiringItem
                  jobtitle={item.jobName}
                  detail={item.description}
                  location={item?.location}
                  date={item.date}
                  image={item?.displayImages[0]?.url}
                  item={item}
                />
              )}
            />}
        </>
      }
      {/* <MapSection onPress={handleOnMap} /> */}
    </SafeAreaView>
  );
};

export default Jobs;

const MapSection = ({ onPress }) => {
  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: colors.blue,
        position: 'absolute',
        bottom: 60,
        alignSelf: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 30,
        borderRadius: 100,
        paddingHorizontal: 20,
      }}>
      <Text
        style={{
          color: 'white',
          fontFamily: fonts.bold,
          fontSize: fontSize.medium,
          marginRight: 10,
        }}>
        Map
      </Text>
      <Image source={images.mapSection} style={{ width: 20, height: 20 }} />
    </Pressable>
  );
};
