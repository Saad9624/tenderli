import {View, Text, Pressable, Image, ScrollView} from 'react-native';
import React, {useEffect, useState} from 'react';
import styles from './styles';
import {BreadCrumb} from '../../../components';
import {houseDiscount, mainCategoryArray} from '../../../utils/contants';
import {colors, images} from '../../../utils';
import {updateRentalModule} from '../../../container/counterSlice';
import {useDispatch} from 'react-redux';

const AddDiscount = () => {
  const [items, setItems] = useState(houseDiscount);
  const dispatch = useDispatch();

  const handleItemPress = index => {
    const updatedItems = items.map((item, i) => ({
      ...item,
      isSelected: i === index ? !item.isSelected : false, // Toggle only for the pressed item, unselect others
    }));
    setItems(updatedItems);
  };

  useEffect(() => {
    const selectedItem = items.filter(item => item.isSelected);
    if (selectedItem?.length) {
      dispatch(updateRentalModule({dicountRate: selectedItem[0]?.discount}));
    }
  }, [items]);

  return (
    <View style={styles.container}>
      <BreadCrumb
        style={{paddingHorizontal: 0}}
        headLine={'rental services !'}
        heading={'Select discounted long - term'}
      />
      <ScrollView style={{marginBottom: 120}}>
        {items?.map((res, index) => {
          return (
            <Pressable
              onPress={() => handleItemPress(index)}
              key={res.name}
              style={[
                styles.categoryBox,
                {
                  borderColor: res.isSelected
                    ? colors.blue
                    : colors.borderColor,
                },
              ]}>
              <View>
                <Text style={styles.categoryName}>{res?.name}</Text>
                <Text style={styles.desc}>{res?.desc}</Text>
              </View>

              <Pressable style={styles.discountBtn}>
                <Text style={styles.discountText}>{res?.discount}%</Text>
              </Pressable>
            </Pressable>
          );
        })}
        <Text style={styles.rate}>Discount Rate:</Text>
        <Text style={styles.dsocunt}>
          You can also change the discount rate according to your choice.
        </Text>
      </ScrollView>
    </View>
  );
};

export default AddDiscount;
