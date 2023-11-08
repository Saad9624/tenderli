import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import BreadCrum from '../../../../components/breadCrumb';
import {SeeTranslation} from '../../../../components';
import {colors, fonts, images} from '../../../../utils';
import fontSize from '../../../../utils/fontSize';
import {
  Certificate,
  ExperienceItem,
  SimilarConsultants,
} from '../../../../common';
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
          <BreadCrum style={styles.breadCrumb} heading={'Products'} />
          <View>
            <View style={styles.productView}>
              <Image source={images.prodcut} style={styles.productImage} />
              <View>
                <Text style={styles.productName}>Xpress Financial Suite</Text>
                <Text style={styles.productFunction}>Chat bot service</Text>
              </View>
            </View>
            <Text style={styles.productDetail}>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since Read More
            </Text>
          </View>
        </View>
        <View style={styles.educationSection}>
          <Certificate style={styles.certifcate} />
        </View>
        <View style={styles.educationSection}>
          <BreadCrum style={styles.breadCrumb} heading={'Company Size'} />
          <Text style={styles.companySize}>150 - 200 Employees</Text>
        </View>

        <SimilarConsultants heading="Companies you may follow" />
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
  productImage: {
    width: '50%',
    height: 100,
    resizeMode: 'stretch',
    marginRight: 10,
  },
  productName: {
    fontFamily: fonts.bold,
    color: colors.black,
    fontSize: fontSize.medium,
  },
  productFunction: {
    fontFamily: fonts.light,
    color: colors.black,
    fontSize: fontSize.mini,
    marginTop: 5,
  },
  productDetail: {
    fontFamily: fonts.regular,
    color: '#828282',
    fontSize: fontSize.small,
    marginTop: 5,
  },
  productView: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 20,
    marginVertical: 10,
  },
  certifcate: {
    borderTopWidth: 0,
    borderBottomWidth: 0,
  },
  companySize: {
    marginVertical: 10,
    fontSize: fontSize.small,
    color: '#828282',
    fontFamily: fonts.regular,
  },
});
