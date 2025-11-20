import {Text, Image, View} from 'react-native';
import React from 'react';
import styles from './styles';
import { images} from '../../utils';
import moment from 'moment';

const ReviewDetail = ({image,details,username,date,userimage,translate}) => {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Image style={styles.imageView} source={{uri: userimage}} />
        <View>
          <Text style={styles.name}>{username}</Text>
          <Text style={styles.date}>{moment(date).format('MMM DD, YYYY')}</Text>
        </View>
      </View>

    {details &&  <Text style={styles.detail}>
        {details}
      </Text>}
      {/* <View style={styles.langview}>
        <Image style={styles.languageimage} source={image} />
        <Text style={styles.translation}>{translate}</Text>
      </View> */}
    </View>
  );
};

export default ReviewDetail;
