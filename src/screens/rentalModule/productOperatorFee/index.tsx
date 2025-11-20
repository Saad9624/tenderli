import {View, Text, FlatList, Pressable, Image} from 'react-native';
import React, {useEffect, useState} from 'react';
import styles from './styles';
import {BreadCrumb} from '../../../components';
import {operatorFee} from '../../../utils/contants';
import {colors} from '../../../utils';
import {useDispatch} from 'react-redux';
import {updateRentalModule} from '../../../container/counterSlice';

const OperatorFee = () => {
  const [items, setItems] = useState(operatorFee);
  const dispatch = useDispatch();

  const handleItemPress = (item, index) => {
    dispatch(updateRentalModule({rentalDuration: item.value}));
    const updatedItems = items.map((item, i) => ({
      ...item,
      isSelected: i === index ? !item.isSelected : false, // Toggle only for the pressed item, unselect others
    }));
    setItems(updatedItems);
  };

  return (
    <View style={styles.container}>
      <BreadCrumb
        style={{paddingHorizontal: 10, paddingTop: 0}}
        headLine={'Operator Fees'}
        heading={'Vehicle Presentation Options and '}
      />
      <FlatList
        numColumns={2}
        data={items}
        keyExtractor={(item, index) => index.toString()} // Use index as the key
        showsVerticalScrollIndicator={false}
        style={{flex: 1}}
        renderItem={({item, index}) => (
          <Pressable
            onPress={() => handleItemPress(item, index)}
            key={index}
            style={[
              styles.categoryBox,
              {
                borderColor: item.isSelected ? colors.blue : colors.borderColor,
              },
            ]}>
            <Image style={styles.catImage} />
            <Text style={styles.categoryName}>{item?.name}</Text>
            <Text style={styles.desc}>{item?.desc}</Text>
          </Pressable>
        )}
      />
    </View>
  );
};

export default OperatorFee;
