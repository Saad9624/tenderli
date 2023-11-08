import {View, Text, Pressable, Image, ScrollView} from 'react-native';
import React from 'react';
import styles from './styles';
import BreadCrum from '../../components/breadCrumb';
import {images} from '../../utils';

const OtherServices = ({heading}) => {
  return (
    <View>
      <BreadCrum
        style={{paddingHorizontal: 0}}
        heading={heading ? heading : 'Similar Consultants'}
      />
      <ScrollView showsHorizontalScrollIndicator={false} horizontal>
        {[1, 2, 3].map(res => {
          return (
            <View style={styles.container} key={res}>
              <Image source={images.emma} style={styles.image} />
              <View>
                <View style={styles.nameView}>
                  <Text style={styles.name}>Services Name</Text>
                </View>
                <Text style={styles.desc}>
                  'lorem ipsum' will uncover many web sites still in their
                  infancy.
                </Text>
                <Pressable style={styles.detailBtn}>
                  <Image source={images.plus} style={styles.follow} />
                  <Text style={styles.detailText}>Follow</Text>
                </Pressable>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default OtherServices;
