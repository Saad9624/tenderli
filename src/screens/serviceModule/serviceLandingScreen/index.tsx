import React, { useEffect, useState } from 'react';
import styles from './styles';
import { ActivityIndicator, SafeAreaView, View } from 'react-native';
import HomeJobsPortal from '../../../components/homeJobsPortal';
import {
  JobRequest,
  JobCategories,
  SearchBar,
  ConsultancyItem,
  OnlineProfileView,
  HiringItem,
  Loader,
} from '../../../components';
import { FlatList } from 'react-native';
import { data, servicesData } from '../../homepageSection/jobs/constant';
import { images } from '../../../utils';
import { consultingHeader, globalContainer } from '../../../utils/contants';
import {
  getAllServices,
  getCategories,
  getListOfRentals,
  getRentalCategories,
  getRentalServiceListing,
  getServiceListing,
  getSubCategories,
} from '../../../api/api';

const ServiceLandingScreen = () => {
  const [tab, setTab] = useState(consultingHeader[0].jobs);
  const [isLoading, setLoading] = useState(false);
  const [selectedTypeCategory, setCategoryOfSelectedType] = useState(null);
  const [subCategories, setSubCategories] = useState(null);
  const [selectedSubCategoryName, setSubCategoryName] = useState('');
  const [list, setList] = useState(null);
  const [serviceLoading, setServiceLoading] = useState(false);

  useEffect(() => {
    getRentalCat();
    getRentalServices('')
  }, []);

  const getSelectedServiceName = e => {
    setLoading(true)
    setCategoryOfSelectedType(null);
    setTab('')
    if (e?.jobs == 'Rental') {
      getRentalCat()
    }
    else {
      const modelName = e?.jobs == 'Consultants' ? 'consultants-services' : 'service-services'
      getSubCategoriesData(modelName)
      if(modelName == 'consultants-services'){
        getConsultantAndServicesListing('onlineConsultancy','')
      }
      else{
        getConsultantAndServicesListing('serviceProvider','')
      }
    }
  };

  const getRentalCat = () => {
    setLoading(true);

    getRentalCategories().then(res => {
      const formattedData = res.data?.map((res) => {
        return {
          categoryName: res?.rentalCategoryName,
          id: res?._id,
          type: res?.type,
          subcategories: res?.subcategories
        }
      })
      if (res?.data) {
        setCategoryOfSelectedType(formattedData);
        setSubCategoryName(formattedData[0]?.categoryName)
        setSubCategories(formattedData[0]?.subcategories)
        setTab(formattedData[0]?.categoryName)
      }
      setLoading(false);
    });
  };

  const getSubCategoriesData = async (category) => {
    setLoading(true)
    const result = await getSubCategories(category);
    setCategoryOfSelectedType(result?.data?.categories);
    setSubCategories(null)
    setSubCategoryName('')
    setLoading(false)
    // if (result?.data?.categories?.length) {
    //   setSubCategories(result?.data?.categories);
    //   if (result?.data?.categories?.length) {
    //     // getJob(jobType, result?.data?.categories[0]?._id);
    //   }
    //   else {
    //     setJobs(null);

    //   }
    // }

  }

  const getSelectedSubCategory = e => {

    setTab(e?.categoryName)
    
    if (e?.subcategories?.length) {
      setSubCategories(e?.subcategories)
      setSubCategoryName(e?.categoryName)
    }

    if(e?.categoryName.includes('Rental')){
      getRentalServices(e?.id)
    }
    else if(e?.modelName == 'consultants-services') {
      getConsultantAndServicesListing('onlineConsultancy',e?._id)
    }
    else{
      getConsultantAndServicesListing('serviceProvider',e?._id)
    }
  };

  const getRentalServices = async (categoryId) => {
    setServiceLoading(true)
    const result = await getRentalServiceListing(categoryId)
    if (result?.data?.success) {
      setList(result?.data?.listing)
    }
    setServiceLoading(false)
  }

  const getConsultantAndServicesListing = async (serviceType,categoryId) => {
    setServiceLoading(true)
    const result = await getServiceListing(serviceType, categoryId)
    // console.log("result",JSON.stringify(result?.data?.listing[1]));
    
    if (result?.data?.success) {
      setList(result?.data?.listing)
    }
    setServiceLoading(false)
  }

  return (
    <SafeAreaView style={globalContainer}>
      <View style={{ marginBottom: 30, flex: 1 }}>
        <SearchBar
          mainText="Search"
          subText="Finances . Education . more"
          image={images.Frame}
        />
        <HomeJobsPortal
          getSelectedTab={getSelectedServiceName}
          data={consultingHeader}
        />


        <JobCategories
          isLoading={isLoading}
          getSelectedCategory={getSelectedSubCategory}
          data={selectedTypeCategory}
          tab={tab}
        />

        {/* Bottom Category Modal */}

        {subCategories?.length && !isLoading &&
          <JobRequest
            data={subCategories?.map((res) => { return { ...res, rentalCategoryName: res?.subcategoryName, } })}
            mainText={selectedSubCategoryName}
            subText={`${subCategories?.length} Sub-Categories`} />}

        {serviceLoading ? <View style={styles.loadingView}>
          <ActivityIndicator size={'large'} />
        </View> :
          <FlatList
            style={{ flex: 1, zIndex: -9999 }}
            data={list}
            renderItem={({ item }) => {
              const isCompanyProfile = item?.userProfile == 'company'
              return(
                <HiringItem
                  showReview={false}
                  showPrice
                  showUserInfo
                  image={
                    item.productImages?.length
                      ? item?.productImages[0]
                      : item?.onlineConsultancyForm?.length ? item?.onlineConsultancyForm[0]?.consultancyImages[0]:''
                  }
                  seeTranslation={false}
                  showRating={false}
                  showLocation
  
                  item={item}
                  jobtitle={isCompanyProfile?item?.companyId?.industry: item.userId?.jobTitle ||item?.userId?.fullName}
                  detail={isCompanyProfile?item?.onlineConsultancyForm[0]?.serviceTitle: item.productDescription}
                  location={item.location}
                  date={item.date}
                  price={isCompanyProfile ? ((item?.pricing[0]?.currencyCode || '') + " " + (item?.pricing[0]?.hourlyRate || '0')): (item?.basePriceCurrencyCode || '') + " " + (item?.basePrice || '0')}
                  userName={isCompanyProfile? item?.companyId?.companyName: item?.userId?.fullName}
                  profileImage={isCompanyProfile ? item?.companyId?.companyImage : item?.userId?.profileImage}
                />
              )
            }}
            ItemSeparatorComponent={() => (<View style={styles.separator} />)}
          />}
      </View>
    </SafeAreaView>
  );
};

export default ServiceLandingScreen;
