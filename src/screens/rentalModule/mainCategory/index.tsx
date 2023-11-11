import {View, Text, Image, Pressable} from 'react-native';
import React, {useState} from 'react';
import styles from './styles';
import {images} from '../../../utils';
import {mainCategoryArray} from '../../../utils/contants';
import {BreadCrumb} from '../../../components';

const MainCategory = () => {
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
            <View style={styles.row}>
              <Image
                style={styles.checkBox}
                source={
                  res.isSelected ? images.categoryCheck : images.categoryUnCheck
                }
              />
              <Text style={styles.categoryName}>{res?.name}</Text>
            </View>

            <Image style={styles.catImage} source={res?.image} />
          </Pressable>
        );
      })}
    </View>
  );
};

export default MainCategory;
