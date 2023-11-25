import React, {useState} from 'react';
import styles from './styles';
import {SafeAreaView, View} from 'react-native';
import HomeJobsPortal from '../../../components/homeJobsPortal';
import {
  JobRequest,
  JobCategories,
  SearchBar,
  ConsultancyItem,
  OnlineProfileView,
  HiringItem,
} from '../../../components';
import {FlatList} from 'react-native';
import {data, servicesData} from '../../homepageSection/jobs/constant';
import {images} from '../../../utils';
import {consultingHeader, globalContainer} from '../../../utils/contants';

const Jobs = () => {
  const [tab, setTab] = useState(consultingHeader[0].jobs);
  const getSelectedTab = e => setTab(e.jobs);
  return (
    <SafeAreaView style={globalContainer}>
      <SearchBar
        mainText="Search"
        subText="Finances . Education . more"
        image={images.Frame}
      />
      <HomeJobsPortal getSelectedTab={getSelectedTab} data={consultingHeader} />
      <JobCategories />
      {tab == consultingHeader[0].jobs && (
        <View style={{flex: 1}}>
          <OnlineProfileView />
          <FlatList
            style={{flex: 1}}
            data={data}
            renderItem={({item}) => <ConsultancyItem item={item} />}
          />
        </View>
      )}
      {tab == consultingHeader[1].jobs && (
        <View style={{flex: 1}}>
          <JobRequest mainText="Services" subText="07 Sub-Categories" />
          <FlatList
            style={{flex: 1, zIndex: -9999}}
            data={servicesData}
            renderItem={({item}) => (
              <HiringItem
                showReview
                showPrice
                showUserInfo
                seeTranslation={false}
                showRating
                showLocation
                item={item}
                jobtitle={item.main}
                detail={item.sub}
                location={item.location}
                date={item.date}
              />
            )}
          />
        </View>
      )}
      {tab == consultingHeader[2].jobs && (
        <View style={{flex: 1}}>
          <JobRequest mainText="Rental " subText="07 Sub-Categories" />
          <FlatList
            style={{flex: 1, zIndex: -9999}}
            data={servicesData}
            renderItem={({item}) => (
              <HiringItem
                showReview
                showPrice
                showUserInfo
                seeTranslation={false}
                showRating
                showLocation
                jobtitle={item.main}
                detail={item.sub}
                location={item.location}
                date={item.date}
              />
            )}
          />
        </View>
      )}
    </SafeAreaView>
  );
};

export default Jobs;
