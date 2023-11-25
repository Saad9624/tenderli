import React, {useState} from 'react';
import styles from './styles';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  Image,
  ImageBackground,
  Pressable,
} from 'react-native';
import {images} from '../../../utils';
import {
  AdvisorSection,
  CalendarModal,
  CustomTabs,
  HeaderSection,
  ImageHeader,
  TenderSecureView,
} from '../../../components';
import InformationTab from './informationTab';
import DocumentTab from './documentTab';
import {useNavigation} from '@react-navigation/native';
const JobInformation = () => {
  const [visitbility, setVisibility] = useState(false);
  const onSelectDate = () => setVisibility(!visitbility);
  const navigation = useNavigation();

  const handleRoute = route => (e: any) => navigation.navigate(route);

  return (
    <SafeAreaView style={styles.pageView}>
      <ScrollView style={{marginBottom: 60}}>
        <ImageHeader />
        <HeaderSection
          data={{
            heading: 'Looking for an Engineer',
            detail:
              'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
          }}
        />
        <View style={styles.row}>
          <Text style={styles.jobpostView}>
            Job in a Pharma Company is posted{'\n'}by
            <Text style={styles.jobPoster}> Marriot James</Text>
          </Text>
          <Image style={styles.imageadviser} source={images.adviser} />
        </View>
        <AdvisorSection />
        <CustomTabs
          data={[
            {
              id: 1,
              tabHeading: 'Information',
              image: images.information,
              isSelected: true,
            },
            {
              id: 2,
              tabHeading: 'Document',
              image: images.newDoc,
              isSelected: false,
            },
          ]}
          informationTab={<InformationTab />}
          documentTab={<DocumentTab />}
        />
        <TenderSecureView />
      </ScrollView>

      <View style={styles.offerView}>
        <Pressable onPress={onSelectDate}>
          <Text style={styles.submit}>Submit Before:</Text>
          <Text style={styles.date}>01 - 05 Sep</Text>
        </Pressable>

        <Pressable onPress={handleRoute('MakingOffer')} style={styles.offerBtn}>
          <Text style={styles.offerTxt}>Make an offer</Text>
        </Pressable>
      </View>
      <CalendarModal
        title={'Calendar'}
        setVisibility={setVisibility}
        visitbility={visitbility}
      />
    </SafeAreaView>
  );
};

export default JobInformation;
