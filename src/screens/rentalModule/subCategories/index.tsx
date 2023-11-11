import {View, Text, Image, Pressable, FlatList} from 'react-native';
import React, {useState} from 'react';
import styles from './styles';
import {colors, images} from '../../../utils';
import {mainCategoryArray, subCategories} from '../../../utils/contants';
import {BreadCrumb} from '../../../components';

const SubCategories = () => {
  const [items, setItems] = useState(subCategories);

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
        style={{paddingHorizontal: 10}}
        headLine={'Vehicle!'}
        heading={'Select the category of your'}
      />
      <FlatList
        numColumns={2}
        data={items}
        keyExtractor={(item, index) => index.toString()} // Use index as the key
        showsVerticalScrollIndicator={false}
        style={{flex: 1}}
        renderItem={({item, index}) => (
          <Pressable
            onPress={() => handleItemPress(index)}
            key={index}
            style={[
              styles.categoryBox,
              {
                borderColor: item.isSelected ? colors.blue : colors.borderColor,
              },
            ]}>
            <Image style={styles.catImage} source={item?.image} />
            <Text style={styles.categoryName}>{item?.name}</Text>
          </Pressable>
        )}
      />
    </View>
  );
};

export default SubCategories;
