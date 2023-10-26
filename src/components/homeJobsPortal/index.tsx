import React from 'react';
import {View, Text, Image} from 'react-native';
import styles from './styles';
import {images} from '../../utils';
import {FlatList} from 'react-native';

 const jobs=[
  {
    image:images.work,
    jobs:'Job Requests',
   
  },
  {
    image:images.sofa,
    jobs:'Rental Requests',
   
  },
  {
    image:images.bag,
    jobs:'Purchase',

   
  },
];

const renderitem = ({item,textColor, tintcolor,}) => {
  return (
<View style={styles.jobsView}>
    <Image style={[styles.jobsimage,{tintColor:tintcolor}]}
    source={item.image}></Image>
    <Text style={[styles.text,{color:textColor}]}>{item.jobs}</Text>
</View>
    );
};

const HomeJobsPortal = () => {
  return (
<View>
<FlatList renderItem={renderitem} data={jobs} numColumns={3}/>
</View>
    );
};


export default HomeJobsPortal;