import {FlatList, Image, Text, View, StatusBar, Pressable} from 'react-native';
import React, {useState, useRef, useEffect} from 'react';
import styles from './styles';
import {images} from '../../../utils';
import {ActiveDot, DeActiveDot} from '../../../components/dots';
import {onBoardingContent} from '../../../utils/contants';
import { useSelector } from 'react-redux';

const OnBoarding = ({navigation}) => {
  const [scrollValue, setScrollVue] = useState(1);
  const [user, setUser] = useState(null);
  const flatList = useRef(null);
  const [index, setIndex] = useState(0); 
 
  

  const renderItem = ({item}) => {
    return (
      <View key={item.id} style={styles.textView}>
        <Text style={styles.heading}>{item?.heading}</Text>
        <Text style={styles.subHeading}>{item?.subHeading}</Text>
      </View>
    );
  };

  const onViewRef = React.useRef((viewableItems: any) => {
    if (viewableItems != null && viewableItems?.changed.length > 0) {
      setScrollVue(viewableItems?.changed[0].item?.id);
      setIndex(viewableItems?.changed[0].index);
    }
  });

  const onViewCallBack = React.useCallback(viewableItems => {
    console.log(viewableItems?.changed[0]?.item?.id);
    setScrollVue(viewableItems?.changed[0].item?.id);
    setIndex(viewableItems?.changed[0].index);
  }, []);

  const viewConfigRef = React.useRef({viewAreaCoveragePercentThreshold: 100});

  const onBack = () => {
    flatList?.current?.scrollToIndex({index: index - 1});
  };
  const onNext = () => {
    // flatList?.current?.scrollToIndex({index: index + 1});
    if (index >= 2) flatList?.current?.scrollToIndex({index: 0});
    else flatList?.current?.scrollToIndex({index: index + 1});
  };

  // console.log('index', index);

  const handleNavigation = () => navigation.navigate('SocialLogin');
  return (
    <View style={{flex: 1, backgroundColor: 'white'}}>
      <View style={{flex: 5}}>
        <View style={{flex: 2.8, backgroundColor: '#104AF3'}}>
          <Pressable onPress={handleNavigation} style={styles.skipView}>
            <Text style={styles.skipText}>Skip</Text>
          </Pressable>
          <Image source={images.onBoarding} style={styles.iphone} />
        </View>

        <View style={styles.textContainer}>
          <FlatList
            ref={flatList}
            keyExtractor={item => item.id.toString()}
            showsHorizontalScrollIndicator={false}
            onViewableItemsChanged={onViewRef.current}
            viewabilityConfig={viewConfigRef.current}
            pagingEnabled
            horizontal
            data={onBoardingContent}
            renderItem={renderItem}
          />
        </View>
      </View>
      <View style={styles.bottomView}>
        {index > 0 && (
          <Pressable style={styles.goBackView} onPress={onBack}>
            <Image style={styles.btn} source={images.goBack} />
          </Pressable>
        )}
        <View style={styles.row}>
          {onBoardingContent?.map(res => {
            if (res?.id == scrollValue) return <ActiveDot />;
            return <DeActiveDot />;
          })}
        </View>
        <Pressable style={styles.nextBtnView} onPress={onNext}>
          <Image style={styles.rightBtn} source={images.nextBtn} />
        </Pressable>
      </View>
    </View>
  );
};

export default OnBoarding;
