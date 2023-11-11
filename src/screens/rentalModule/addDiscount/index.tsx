import {View, Text, Pressable, Image} from 'react-native';
import React, {useState} from 'react';
import styles from './styles';
import {BreadCrumb} from '../../../components';
import {mainCategoryArray} from '../../../utils/contants';
import {images} from '../../../utils';

const AddDiscount = () => {
  const [items, setItems] = useState(mainCategoryArray);

  const handleItemPress = index => {
    const updatedItems = items.map((item, i) => ({
      ...item,
      isSelected: i === index ? !item.isSelected : false, // Toggle only for the pressed item, unselect others
    }));
    setItems(updatedItems);
  };

  return (
    <View style={styles.container}>
      <BreadCrumb
        style={{paddingHorizontal: 0}}
        headLine={'rental item !'}
        heading={'Select the category of your'}
      />
      {items?.map((res, index) => {
        return (
          <Pressable
            onPress={() => handleItemPress(index)}
            key={res.name}
            style={styles.categoryBox}>
            <View>
              <Text style={styles.categoryName}>{res?.name}</Text>
              <Text style={styles.desc}>
                {'Offer 20% of your first 3 bookings'}
              </Text>
            </View>

            <Pressable style={styles.discountBtn}>
              <Text style={styles.discountText}>10%</Text>
            </Pressable>
          </Pressable>
        );
      })}

      <Text style={styles.rate}>Discount Rate:</Text>
      <Text style={styles.dsocunt}>
        You can also change the discount rate according to your choice.
      </Text>
    </View>
  );
};

export default AddDiscount;
