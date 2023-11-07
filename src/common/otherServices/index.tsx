import {View, Text, Pressable, Image, ScrollView} from 'react-native';
import React from 'react';
import styles from './styles';
import BreadCrum from '../../components/breadCrumb';

const OtherServices = () => {
  return (
    <View>
      <BreadCrum heading={'Some other services'} />
      <ScrollView
        style={{paddingStart: 20}}
        showsHorizontalScrollIndicator={false}
        horizontal>
        {[1, 2, 3].map(res => {
          return (
            <View style={styles.container} key={res}>
              <Image style={styles.image} />
              <View>
                <View style={styles.nameView}>
                  <Text style={styles.name}>Services Name</Text>
                  <Pressable style={styles.detailBtn}>
                    <Text style={styles.detailText}>View details</Text>
                  </Pressable>
                </View>
                <Text style={styles.desc}>
                  'lorem ipsum' will uncover many web sites still in their
                  infancy.
                </Text>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default OtherServices;
