import React, {useEffect, useState} from 'react';
import styles from './styles';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  Image,
  ImageBackground,
  Pressable,
  LogBox,
} from 'react-native';
import {images} from '../../../utils';
import {
  AdvisorSection,
  CalendarModal,
  CustomTabs,
  HeaderSection,
  ImageHeader,
  Line,
  TenderSecureView,
} from '../../../components';
import {OtherServices, PricingCategory} from '../../../common';
import InformationTab from '../../jobPostingRequest/jobInformation/informationTab';
import SimilarConsulants from '../../../common/similarConsultants';
// import InformationTab from './informationTab';
// import DocumentTab from './documentTab';
const JobInformation = () => {
  const [visitbility, setVisibility] = useState(false);

  const onSelectDate = () => setVisibility(!visitbility);

  return (
    <SafeAreaView style={styles.pageView}>
      <ScrollView style={{marginBottom: 60}}>
        <ImageHeader />
        <HeaderSection
          data={{
            heading: 'Real Estate Service',
            detail:
              'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
            price: '$ 52',
            showTranslation: false,
          }}
        />
        <PricingCategory />
        <AdvisorSection />
        <Line />
        <InformationTab isServiceDetail showMessageBtn />
        <OtherServices />
        <SimilarConsulants />
      </ScrollView>

      <View style={styles.offerView}>
        <Pressable onPress={onSelectDate}>
          <Text style={styles.submit}>Price:</Text>
          <View
            style={{flexDirection: 'row', alignItems: 'center', marginTop: 2}}>
            <Text style={styles.price}>$ 650</Text>
            <Text style={styles.perWeek}>/ per week</Text>
          </View>
        </Pressable>

        <Pressable onPress={onSelectDate} style={styles.offerBtn}>
          <Text style={styles.offerTxt}>Show Dates</Text>
        </Pressable>
      </View>
      <CalendarModal
        isService
        setVisibility={setVisibility}
        visitbility={visitbility}
      />
    </SafeAreaView>
  );
};

export default JobInformation;
