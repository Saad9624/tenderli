import {View, Text, Image, Pressable, FlatList} from 'react-native';
import React, {useEffect, useState} from 'react';
import styles from './styles';
import {colors, fonts, images} from '../../../utils';
import {BreadCrumb} from '../../../components';
import {useDispatch} from 'react-redux';
import {updateRentalModule} from '../../../container/counterSlice';

const SubCategories = ({subCategory}) => {
  const [items, setItems] = useState(subCategory[0]?.subcategories);
  const dispatch = useDispatch();
  const [subSubCategory, setSubSubCategory] = useState(null);
  const [categoryName, setCategoryName] = useState(
    subCategory[0]?.rentalCategoryName,
  );

  const handleItemPress = index => {
    const updatedItems = items.map((item, i) => ({
      ...item,
      isSelected: i === index ? !item.isSelected : false, // Toggle only for the pressed item, unselect others
    }));
    setItems(updatedItems);
  };

  useEffect(() => {
    const selectedItem = items.filter(item => item.isSelected);
    if (selectedItem.length) {
      dispatch(updateRentalModule({subcategoryId: selectedItem[0]._id}));
      if (categoryName !== 'House Rental') {
        setCategoryName(selectedItem[0].subcategoryName);

        setSubSubCategory(selectedItem[0]?.additionalSubcategories);
      }
    }
  }, [items]);

  const handleBack = () => {
    setSubSubCategory(null);
    setCategoryName(subCategory[0]?.rentalCategoryName);
  };

  const handleSubCatgoryType = (item, index) => {
    const updatedItems = subSubCategory.map((item, i) => ({
      ...item,
      isSelected: i === index ? !item.isSelected : false, // Toggle only for the pressed item, unselect others
    }));
    setSubSubCategory(updatedItems);
    dispatch(updateRentalModule({subcategoryTypeId: item._id}));
  };
  return (
    <View style={styles.container}>
      <BreadCrumb
        style={{paddingHorizontal: 10}}
        headLine={categoryName}
        heading={'Select the category of your'}
      />
      {subSubCategory?.length ? (
        <Pressable onPress={handleBack}>
          <Text
            style={{
              marginHorizontal: 10,
              color: 'black',
              fontFamily: fonts.semiBold,
            }}>
            Back
          </Text>
        </Pressable>
      ) : null}
      <FlatList
        numColumns={2}
        data={subSubCategory ? subSubCategory : items}
        keyExtractor={(item, index) => index.toString()} // Use index as the key
        showsVerticalScrollIndicator={false}
        style={{flex: 1}}
        renderItem={({item, index}) => (
          <Pressable
            onPress={() =>
              subSubCategory?.length
                ? handleSubCatgoryType(item, index)
                : handleItemPress(index)
            }
            key={index}
            style={[
              styles.categoryBox,
              {
                borderColor: item.isSelected ? colors.blue : colors.borderColor,
              },
            ]}>
            <Image style={styles.catImage} source={item?.image} />
            <Text style={styles.categoryName}>
              {item?.additionalSubcategoryName
                ? item?.additionalSubcategoryName
                : item?.subcategoryName}
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
};

export default SubCategories;
