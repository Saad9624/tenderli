import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import BreadCrum from '../../../../components/breadCrumb';
import {SeeTranslation} from '../../../../components';
import {colors, fonts, images} from '../../../../utils';
import fontSize from '../../../../utils/fontSize';
import {
  ExperienceItem,
  ReviewSection,
  SimilarConsultants,
} from '../../../../common';
import {HEIGHT} from '../../../../utils/contants';
import {ConsultancyItem} from '../../../../listItems';

const Consultant = ({data}) => {
  return (
    <ScrollView style={{flex: 1}}>
      <View style={styles.container}>
        <View style={styles.experienceSection}>
          <BreadCrum
            style={styles.breadCrumb}
            heading={'Consultancy service'}
          />
          {data?.map(res => (
            <ConsultancyItem 
            key={res?._id}
            title={res?.onlineConsultancyForm[0]?.serviceTitle}
            description={res?.onlineConsultancyForm[0]?.description}
            image={res?.onlineConsultancyForm[0]?.consultancyImages[0]}
            location={res?.location}
            phone={res?.verifyPhoneNumber}
            price={res?.pricing[0].price}
            phone={res?.verifyPhoneNumber}
            date={res?.scheduleDate}
            ratePerHour={res?.pricing[0]?.hourlyRate}
            item={res} key={res} />
          ))}
        </View>
        {/* <ReviewSection /> */}
      </View>
    </ScrollView>
  );
};

export default Consultant;

const styles = StyleSheet.create({
  aboutSection: {
    borderColor: '#EBF0FF',
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginVertical: 10,
    paddingHorizontal: 15,
  },
  experienceSection: {
    borderColor: '#EBF0FF',
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginVertical: 10,
    paddingHorizontal: 15,
  },
  educationSection: {
    borderColor: '#EBF0FF',
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginVertical: 10,
    paddingHorizontal: 15,
  },
  container: {
    paddingHorizontal: 10,
    flex: 1,
  },
  breadCrumb: {
    paddingVertical: 0,
    paddingTop: 5,
    paddingHorizontal: 0,
  },
  desc: {
    fontFamily: fonts.regular,
    fontSize: fontSize.small,
    lineHeight: 20,
    marginVertical: 8,
  },
  badge: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
    color: 'black',
  },
  badgeImage: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
    borderRadius: 25,
    marginRight: 10,
  },
  position: {
    fontFamily: fonts.regular,
    fontSize: fontSize.small,
    color: 'black',
    marginTop: 2,
  },
  talentItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: 15,
  },
  report: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
  },
  reportView: {
    flexDirection: 'row',
    marginVertical: 15,
    alignItems: 'center',
  },
  reportText: {
    fontFamily: fonts.bold,
    color: colors.blue,
    fontSize: fontSize.large,
    marginStart: 3,
  },
});
