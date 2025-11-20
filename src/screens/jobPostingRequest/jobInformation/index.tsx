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
import {colors, images} from '../../../utils';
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
import moment from 'moment';

const JobInformation = ({route}) => {
  const [visitbility, setVisibility] = useState(false);
  const onSelectDate = () => setVisibility(!visitbility);
  const navigation = useNavigation();
  const {item} = route?.params; 

  const handleRoute = route => (e: any) => navigation.navigate(route);

  const price = (item?.basePriceCurrencyCode || item?.pricing[0]?.currencyCode || '$') + " "+ (item?.basePrice || item.pricing[0]?.hourlyRate || '0')
  
  return (
    <SafeAreaView style={styles.pageView}>
      <ScrollView style={{marginBottom: 60}}>
        <ImageHeader item={item} />
        <HeaderSection 
          data={{
            heading: item.jobName ? item?.jobName : item?.onlineConsultancyForm[0]?.serviceTitle,
            detail: item.description ? item?.description : item?.onlineConsultancyForm[0]?.description,
            price
          }}
        />
        <View style={styles.row}>
          <Text style={styles.jobpostView}>
            Job posted{'\n'}by 
            <Text style={styles.jobPoster}>{" "+item?.userId.fullName}</Text>
          </Text>
          <Image style={styles.imageadviser} source={{uri: item.userId.profileImage}} />
        </View>
        <AdvisorSection item ={item}/>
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
          informationTab={<InformationTab
            showCancellationPolicy={item?.isService}
            showMessageBtn={item?.isService}
            item ={item}/>}
          documentTab={<DocumentTab item = {item} />}
        />
     {!item?.isService &&   <TenderSecureView />}
      </ScrollView>

    {!item?.isService &&  
    <View style={styles.offerView}>
        <Pressable onPress={onSelectDate}>
          <Text style={styles.submit}>Submit Before:</Text>
          <Text style={styles.date}>{moment(item?.deadlineOfBidding).format('DD-MM-YYYY')}</Text>
        </Pressable>

        <Pressable onPress={handleRoute('MakingOffer')} style={styles.offerBtn}>
          <Text style={styles.offerTxt}>Make an offer</Text>
        </Pressable>
      </View>}
      {item?.isService &&  
    <View style={styles.offerView}>
        <Pressable onPress={onSelectDate}>
          <Text style={styles.submit}>Price:</Text>
          <Text style={styles.price}>{price}</Text>
        </Pressable>

        <Pressable onPress={handleRoute('MakingOffer')} style={[styles.offerBtn,{backgroundColor:colors.black}]}>
          <Text style={styles.offerTxt}>Show Dates</Text>
        </Pressable>
      </View>}
      <CalendarModal
        title={'Calendar'}
        setVisibility={setVisibility}
        visitbility={visitbility}
      />
    </SafeAreaView>
  );
};

export default JobInformation;
