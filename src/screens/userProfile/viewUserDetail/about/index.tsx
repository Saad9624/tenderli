import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import BreadCrum from '../../../../components/breadCrumb';
import {SeeTranslation} from '../../../../components';
import {colors, fonts, images} from '../../../../utils';
import fontSize from '../../../../utils/fontSize';
import {ExperienceItem, SimilarConsultants} from '../../../../common';
import {HEIGHT} from '../../../../utils/contants';

const About = () => {
  return (
    <ScrollView style={{flex: 1}}>
      <View style={styles.container}>
        <View style={styles.aboutSection}>
          <BreadCrum style={styles.breadCrumb} heading={'About Me'} />
          <Text style={styles.desc}>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has Read More
          </Text>
          <SeeTranslation />
        </View>

        <View style={styles.experienceSection}>
          <BreadCrum style={styles.breadCrumb} heading={'Experience'} />
          {[1, 2, 3].map(res => (
            <ExperienceItem />
          ))}
        </View>
        <View style={styles.educationSection}>
          <BreadCrum style={styles.breadCrumb} heading={'Education'} />
          <ExperienceItem showLocation={false} showDuration />
        </View>
        <View style={styles.educationSection}>
          <BreadCrum style={styles.breadCrumb} heading={'Talents'} />
          {[1, 2].map(res => {
            return (
              <View style={styles.talentItem} key={res}>
                <Image source={images.company} style={styles.badgeImage} />
                <View>
                  <Text style={styles.badge}>International Sales</Text>
                  <Text style={styles.position}>Sales Lead at Vinncorp</Text>
                </View>
              </View>
            );
          })}
        </View>
        <View style={styles.reportView}>
          <Image style={styles.report} source={images.report} />
          <Text style={styles.reportText}>Report</Text>
        </View>

        <SimilarConsultants heading="People you may know" />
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
