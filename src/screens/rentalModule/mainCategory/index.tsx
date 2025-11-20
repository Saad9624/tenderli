import {View, Text, Image, Pressable} from 'react-native';
import React, {useEffect, useState} from 'react';
import styles from './styles';
import {images} from '../../../utils';
import {mainCategoryArray} from '../../../utils/contants';
import {BreadCrumb} from '../../../components';

const MainCategory = ({data, getSelectedSubCategory}) => {
  const [items, setItems] = useState([]);

  const handleItemPress = index => {
    const updatedItems = items.map((item, i) => ({
      ...item,
      isSelected: i === index ? !item.isSelected : false, // Toggle only for the pressed item, unselect others
    }));
    setItems(updatedItems);
  };
  useEffect(() => {
    if (data) {
      setItems(data);
    }
  }, [data]);

  useEffect(() => {
    const selectedItem = items.filter(item => item.isSelected);
    if (selectedItem) {
      getSelectedSubCategory(selectedItem);
    }
  }, [items]);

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
            <View style={styles.row}>
              <Image
                style={styles.checkBox}
                source={
                  res.isSelected ? images.categoryCheck : images.categoryUnCheck
                }
              />
              <Text style={styles.categoryName}>{res?.rentalCategoryName}</Text>
            </View>

            <Image style={styles.catImage} source={res?.image} />
          </Pressable>
        );
      })}
    </View>
  );
};

export default MainCategory;
