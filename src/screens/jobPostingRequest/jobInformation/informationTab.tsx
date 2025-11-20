import { FlatList, Image, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import BreadCrum from '../../../components/breadCrumb';
import {
  Button,
  LocationComponent,
  ReviewDetail,
  SeeTranslation,
} from '../../../components';
import { colors, fonts, images } from '../../../utils';
import fontSize from '../../../utils/fontSize';
import { WIDTH } from '../../../utils/contants';
import { ReviewSection, Spacer } from '../../../common';
import { useNavigation } from '@react-navigation/native';
import moment from 'moment';

const InformationTab = ({ showMessageBtn, isServiceDetail, item,showCancellationPolicy,showCityAndCountry }) => {
  const navigation = useNavigation();
  const [showMore, setShowMore] = useState(false);
  const onPressQuestion = () => navigation.navigate('QuestionAsking');

  
  return (
    <View style={styles.tabContainer}>
      <BreadCrum style={{ paddingHorizontal: 0 }} 
      heading={'About this Job'} />
       {item?.description ? (
        <View style={{marginBottom:16}}>
          <Text
            style={styles.desc}
            numberOfLines={showMore ? undefined : 3}
          >
            {item?.description || 'N/A'}
          </Text>

          {item?.description.length > 100 && ( // Show toggle only if text is long enough
            <TouchableOpacity style={styles.rowJustified} onPress={() => setShowMore(!showMore)}>
              <Text style={styles.readMore}>
                {showMore ? 'Show less' : 'Show more'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      ) : null}

      <View style={styles.simpleRow}>
        <Pressable style={styles.collapseBtn}>
          <Text style={styles.collapseText}>Collapse</Text>
        </Pressable>
        {showMessageBtn ? (
          <Pressable style={styles.askBtn}>
            <Text style={styles.askText}>Message</Text>
          </Pressable>
        ) : (
          <Pressable onPress={onPressQuestion} style={styles.askBtn}>
            <Text style={styles.askText}>{'Ask a Question to Advertiser'}</Text>
          </Pressable>
        )}
      </View>

      {!item.isService && (
        <View style={styles.deadLine}>
          <Text style={styles.h1}>Tender Deadline </Text>
          <Text style={styles.h2}>
            {moment(item?.deadlineOfBidding).format('MMM DD, YYYY')}
          </Text>
        </View>
      )}
      {showCityAndCountry && (
        <View style={styles.deadLine}>
          <Text style={styles.h1}>Country & City </Text>
          <Text style={styles.h2}> {item?.city.name} , {item?.country.name}
          </Text>
        </View>
      )}

      {isServiceDetail && (
        <View style={styles.deadLine}>
          <Text style={styles.h1}>Certifications</Text>
          <View style={styles.certificationRow}>
            <Image source={images.certificate} style={styles.certificate} />
            <View>
              <Text style={styles.certificteName}>Silver Coin Awarded</Text>
              <Text style={styles.companyName}>
                Best Software Company of USA
              </Text>
              <Text style={styles.date}>2014 - 2018</Text>
            </View>
          </View>
        </View>
      )}
      <Spacer spacing={4}/>
      <LocationComponent
        
      showLocationDetails={item.isService}
      lat={item?.lat}
      lng={item?.lng}
      location={item?.location}
      />

      {/* <ReviewSection 
      /> */}

      <Spacer/>

      {/* <View style={styles.simpleRow}>
        <Image style={styles.language} source={images.languages} />
        <Text style={styles.translated}>
          Some info has been automatically translated{'\n'}
          <Text style={styles.originalContent}> Show Original Language</Text>
        </Text>
      </View> */}

      {showCancellationPolicy && (
        <View style={styles.deadLine}>
          <Text style={styles.h1}>Cancellation Policy</Text>
          <Text style={styles.h2}>
          {`Cancel before ${moment(item?.date).format('MMM DD')} for a partial refund. After that this offer is nonrefundable`}
          </Text>
        </View>
      )}
    </View>
  );
};

export default InformationTab;

const styles = StyleSheet.create({
  desc: {
    lineHeight: 24,
    fontFamily: fonts.regular,
    fontSize: fontSize.small,
    color: '#717171',
  },
  rowJustified: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    marginVertical: 15,
  },
  simpleRow: {
    flexDirection: 'row',
    marginVertical: 5,
    marginBottom: 20,
  },
  collapseBtn: {
    flex: 1,
    backgroundColor: colors.blue,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  collapseText: {
    fontFamily: fonts.bold,
    paddingVertical: 8,
    color: 'white',
  },
  askBtn: {
    flex: 2,
    backgroundColor: '#1C1C1C',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  tabContainer: {
    paddingHorizontal: 20,
  },
  readMore: {
    fontFamily: fonts.semiBold,
    textDecorationLine: 'underline',
    fontSize: fontSize.medium,
    color: colors.blue,
  },
  askText: {
    fontFamily: fonts.bold,
    paddingVertical: 8,
    color: 'white',
  },
  deadLine: {
    borderColor: '#DCDCDC',
    borderBottomWidth: 1,
    borderTopWidth: 1,
    paddingVertical: 15,
  },
  h1: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.large,
    color: 'black',
  },
  h2: {
    fontFamily: fonts.light,
    fontSize: fontSize.small,
    color: '#717171',
    marginTop: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
  },
  ratingstar: {
    height: 17,
    width: 17,
    resizeMode: 'contain',
  },
  ratingText: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.large,
    color: colors.black,
    paddingLeft: 10,
  },
  reviewDetail: {
    width: WIDTH * 0.6,
    borderColor: '#DCDCDC',
    borderWidth: 1,
    borderRadius: 20,
    padding: 10,
    marginRight: 15,
  },
  imageView: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
    borderRadius: 25,
    marginRight: 10,
  },
  showMore: {
    fontFamily: fonts.semiBold,
    color: 'black',
    textDecorationLine: 'underline',
    fontSize: fontSize.small,
  },
  showMoreBtn: {
    transform: [{ rotate: '270deg' }],
    width: 10,
    height: 10,
    resizeMode: 'contain',
    marginTop: 6,
    marginStart: 5,
  },
  name: {
    color: 'black',
    fontFamily: fonts.medium,
    fontSize: fontSize.small,
  },
  date: {
    color: '#828282',
    fontFamily: fonts.medium,
    fontSize: fontSize.mini,
    marginTop: 3,
  },
  detail: {
    marginVertical: 5,
    color: '#717171',
    fontFamily: fonts.regular,
    fontSize: fontSize.small,
    lineHeight: 24,
  },
  logo: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
    marginLeft: 5,
  },
  btn: {
    width: '100%',
    marginVertical: 30,
    borderColor: colors.blue,
  },
  language: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
    marginTop: 7,
    marginRight: 10,
    tintColor: 'black',
  },
  translated: {
    fontFamily: fonts.light,
    fontSize: fontSize.small,
    color: 'black',
    lineHeight: 24,
  },
  originalContent: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.small,
    color: 'black',
    textDecorationLine: 'underline',
  },
  certificationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
  },
  certificate: {
    resizeMode: 'contain',
    height: 60,
    width: 60,
    marginRight: 10,
  },
  certificteName: {
    color: 'black',
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
  },
  companyName: {
    color: 'black',
    fontFamily: fonts.regular,
    fontSize: fontSize.small,
    marginTop: 2,
  },
});
