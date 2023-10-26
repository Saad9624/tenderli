import React from 'react';
import {View, Text,} from 'react-native';
import styles from './styles';
import {FlatList} from 'react-native';

 const categories=[
{
 text:"Construction" 
},
{
  text:"Insurance" 
 },

 {
  text:"Agriculture" 
 },
 {
  text:"Transportation" 
 },
 {
  text:"Translationn" 
 },
 
];
 const renderItem = ({item}) => {
    return (
<View style={styles.categoryView}>
    <Text style={styles.jobsView}>{item.text}</Text>
</View>
     
  );
};   
const JobCategories = ({}) => {
  return (

   <FlatList renderItem={renderItem} data={categories} numColumns={5}/>
    );
};

export default JobCategories;