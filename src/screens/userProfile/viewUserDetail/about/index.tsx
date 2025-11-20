import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import BreadCrum from '../../../../components/breadCrumb';
import { SeeTranslation } from '../../../../components';
import { colors, fonts, images } from '../../../../utils';
import fontSize from '../../../../utils/fontSize';
import { ExperienceItem, SimilarConsultants } from '../../../../common';
import { HEIGHT } from '../../../../utils/contants';

const About = ({ text, experiences, educations, talents }) => {
  return (
    <ScrollView style={{ flex: 1 }}>
      <View style={styles.container}>
        <View style={styles.aboutSection}>
          <BreadCrum style={styles.breadCrumb} heading={'About Me'} />
          <Text style={styles.desc}>{text}</Text>
          {/* <SeeTranslation /> */}
        </View>

     {experiences?.length ?
        <View style={styles.experienceSection}>
          <BreadCrum style={styles.breadCrumb} heading={'Experience'} />
          {experiences?.map(res => (
            <ExperienceItem
              key={res?._id}
              title={res?.title}
              description={res?.company + " · " + res?.employmentType}
              years={res?.startMonth + " " + res?.startYear + " - " + (res?.current ? 'Present' : (res?.endMonth + " " + res?.endYear))}
              logo={res?.logoUrl}
              location={res?.cityName + ", " + res?.countryName}
              showLocation={true}

            />
          ))}
        </View>:null}
      {educations?.length ?
        <View style={styles.educationSection}>
          <BreadCrum style={styles.breadCrumb} heading={'Education'} />
          {educations?.map(res => (
            <ExperienceItem
              key={res?._id}
              title={res?.school}
              description={res?.degree + " · " + res?.field}
              years={res?.startYear + " - " + (res?.current ? 'Present' : res?.endMonth)}
              logo={res?.logoUrl}
              location={res?.cityName + ", " + res?.countryName}
              showLocation={false}
            />
          ))}
        </View>:null}
       {talents?.length ?
        <View style={styles.educationSection}>
          <BreadCrum style={styles.breadCrumb} heading={'Talents'} />
          {talents?.map(res => (
            <ExperienceItem
              key={res?._id}
              title={res?.title}
              description={res?.subtitle}
              logo={res?.logoUrl}
            />
          ))}
        </View>:null}
        {/* <View style={styles.reportView}>
          <Image style={styles.report} source={images.report} />
          <Text style={styles.reportText}>Report</Text>
        </View> */}

        {/* <SimilarConsultants heading="People you may know" /> */}
      </View>
    </ScrollView>
  );
};

export default About;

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
    paddingHorizontal: 20,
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
