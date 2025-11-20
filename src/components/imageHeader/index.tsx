import {View, ImageBackground, Image, Pressable, FlatList} from 'react-native';
import React, { useRef, useState } from 'react';
import styles from './styles';
import {images} from '../../utils';
import {useNavigation} from '@react-navigation/native';
import FastImage from 'react-native-fast-image';
import { WIDTH } from '../../utils/contants';

const ImageHeader = ({item}) => {
  const navigation = useNavigation();
  const GoBack = () => navigation.goBack();

  const [currentIndex, setCurrentIndex] = useState(0);
  const onViewRef = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  });
  const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 50 });

  
  const carouselImages = item?.displayImages?.length>0 ? item?.displayImages : item?.onlineConsultancyForm[0].consultancyImages?.map((res)=>{return {url:res}})
  
  return (
    <View>
      {/* Carousel */}
      <FlatList
        data={carouselImages}
        keyExtractor={(image, index) => index.toString()}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewRef.current}
        viewabilityConfig={viewConfigRef.current}
        renderItem={({ item: img }) => (
          <FastImage
            source={{ uri: img?.url }}
            style={[styles.imageHeader, { width:WIDTH }]}
          />
        )}
      />

      {/* Fixed Header */}
      <View style={styles.fixedHeader}>
        <Pressable onPress={GoBack}>
          <Image style={styles.actionBtn} source={images.backBtn} />
        </Pressable>
        <Pressable>
          <Image style={styles.actionBtn} source={images.shareBtn} />
        </Pressable>
      </View>

      {/* Indicators */}
      <View style={styles.container}>
        {carouselImages?.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              currentIndex === index && styles.activeDot,
            ]}
          />
        ))}
      </View>
    </View>
  );

  return (
    <FastImage 

    source={item?.displayImages?.length?{uri:item?.displayImages[0]?.url}:images.job1}
    style={styles.imageHeader}>
      <View style={styles.actionHeader}>
        <Pressable onPress={GoBack}>
          <Image style={styles.actionBtn} source={images.backBtn} />
        </Pressable>
        <Pressable>
          <Image style={styles.actionBtn} source={images.shareBtn} />
        </Pressable>
      </View>
    </FastImage>
  );
};

export default ImageHeader;
