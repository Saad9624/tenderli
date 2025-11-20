import styles from './styles';
import { SafeAreaView, Image, Text, View, Pressable, TextInput, TouchableOpacity } from 'react-native';
import React, { useEffect, useState } from 'react';

import { Loader, PostHeader } from '../../../components';
import PostComponent from '../../../components/postComponents';
import { data } from './constant';
import { FlatList } from 'react-native';
import { colors, images } from '../../../utils';
import { BottomSheet } from '../../../common';
import { navigate } from '../../../navigation/navigationService';
import { getIconForType, handleOpenPicker } from '../../../utils/contants';
import { useSelector } from 'react-redux';
import { createStream, getCategoriesofSubCategories, getJobCategory, getRentalCategories, getSubCategories, uploadImageToServer } from '../../../api/api';


const PostJob = ({ navigation }: any) => {

  const [subCategoryModal, setSubCategoryModal] = useState(false);
  const [jobVisibility, setJobVisibility] = useState(false);
  const [image, setImage] = useState(null);
  const [userInput, setUserInput] = useState('');
  const user = useSelector(state => state?.CounterReducer?.user);
  const userId = user?._id;
  const [isLoading, setLoading] = useState(false);
  const [jobCategories, setCategories] = useState([]);
  const [selectedMainCategory, setMainCategory] = useState('');
  const [subCategories, setSubCategories] = useState([]);
  const [categoriesOfSubCategori, setCategoriesOfSubCategory] = useState([]);
  const [openCategoryId, setOpenCategoryId] = useState(null);
  const [openCategories, setOpenCategories] = useState({});
  const [jobDetail, setJobDetail] = useState({
    selectedCategoryId: '',
    selectedSubCategoryId: '',
    jobType:'',
  });

  const toggleCategory =async (id) => {
    setOpenCategories(prev => ({
      ...prev,
      [id]: !prev[id],
    }));
    if (openCategoryId === id) {
      setOpenCategoryId(null);
      return;
    }
  
    setOpenCategoryId(id);
    if (!categoriesOfSubCategori[id]) {
      
      try {

        const response = await getCategoriesofSubCategories(id);
        if (response?.data?.success) {
          // assuming response.data is the subcategory array
          setCategoriesOfSubCategory((prev) => ({
            ...prev,
            [id]: response.data?.subcategories,
          }));
        }
      } catch (error) {
        console.error("Error fetching subcategories:", error);
      }
    }
    else{
      console.log("alrady");
      
    }
  };

  const toggleJobVisibilityModal = () => setJobVisibility(!jobVisibility);
  const selectcategory = () => setSubCategoryModal(!subCategoryModal);

  const handleImagePicker = () => {
    handleOpenPicker(response => {
      console.log("response", response?.assets[0]);
      setImage(response?.assets[0])

      const imagesuri = response.assets.map(item => {
        return item.uri;
      });
    });
  };

  const uploadImage = uri => {
    const formData = new FormData();
    formData.append('document', {
      name: 'image.png',
      type: 'image/png',
      uri: uri,
    });

    uploadImageToServer(formData).then(res => {
      setLoading(false);

    });
  };


  const postStream = () => {
    if (image == null) return alert('Select Image');
    if (userInput == '') return alert('Enter Some Message');

    const formData = new FormData();
    // setLoading(true);
    formData.append('image', {
      name: image?.fileName,
      type: 'image/png',
      uri: image?.uri,
    });
    formData.append("text", userInput);
    formData.append("userId", userId);
    setLoading(true);
    createStream(formData)
      .then((res) => {
        setLoading(false);
        if (res?.data?.message) {
          alert(res?.data?.message)
        }

      })
      .catch((err) => {
        console.log("err", err);
        setLoading(false);

      })
  }

  const handleSelect = (id) => {
    setJobDetail({
      ...jobDetail,
      selectedSubCategoryId: id
    })
    setTimeout(() => {
      selectcategory()
      navigation.navigate('PostDetails',jobDetail)
    }, 1000);
    
  }

  const renderItem = ({ item }) => (
    <View>
      <TouchableOpacity
        style={styles.categoryRow}
        // onPress={() => console.log(item._id)}
        onPress={() => toggleCategory(item._id)}
      >
        <Text style={styles.categoryTitle}>{item?.categoryName}</Text>
        {item?.subcategories?.length > 0 && (
          <Image
            source={openCategories[item._id] ? images.downArrow : images.chevronRight}
            style={{ width: 20, height: 20 }}
          />
        )}
      </TouchableOpacity>

      {!item?.subcategories?.length&& openCategoryId==item?._id  &&
        categoriesOfSubCategori[item._id]?.map((sub, index) => (
          <Pressable 
          onPress={()=>handleSelect(item?._id)} 
          key={index} style={styles.subCategoryRow}>
            <Text style={styles.subCategoryName}>{sub?.subCategoryName}</Text>
          </Pressable>
        ))}

{item?.subcategories?.length&& openCategoryId==item?._id  &&
        item?.subcategories?.map((sub, index) => (
          <Pressable 
          onPress={()=>handleSelect(item?._id)} 
          key={index} style={styles.subCategoryRow}>
            <Text style={styles.subCategoryName}>{sub?.subCategoryName || sub?.subcategoryName}</Text>
          </Pressable>
        ))}
    </View>
  );

  const getModulesCategory = async () => {
    const result = await getJobCategory();
    if (result?.data?.success) {
      setCategories(result?.data?.modelTypes)
    }
  }
  useEffect(() => {
    getModulesCategory();
  }, [])
  
  const getSubCategoriesData = async (category) => {
    setLoading(true)
      const result = await getSubCategories(category);
      setLoading(false)
      if (result?.data?.success) {
        setSubCategories(result?.data?.categories);
        if(result?.data?.categories?.length){
          setSubCategoryModal(true)

        }else{
          alert("No Categories Found")
        }
      }
    // else if(jobType == 'rental-categories'){
    //   const result  = await getRentalCategories()
    //   if(result?.data?.length){
    //     const transformedData = result.data.map(item => ({
    //       ...item,
    //       categoryName: item.rentalCategoryName,
    //     }));
    //     setSubCategories(transformedData);
    //     setSubCategoryModal(true)
    //   }
    // }
    setLoading(false)
   
  }

  return (
    <SafeAreaView style={styles.pageView}>
      <PostHeader
        onPostPress={postStream}
        bordercolor={colors.border} textcolor={colors.gray3} />
      {isLoading && <Loader />}
      <TextInput
        onChangeText={(e) => setUserInput(e)}
        style={styles.text}
        placeholder='Write your message'
      />
      <Image style={styles.camp} source={{ uri: image?.uri }} />
      <View style={{
        flexDirection: 'row', alignItems: 'center',
        bottom: 100, position: 'absolute',
        justifyContent: 'space-between',
        marginHorizontal: 20
      }}>

        <Pressable
          // onPress={
          //   item.jobitem == 'Photo/Video'
          //     ? toggleModal1
          //     : item.jobitem == 'Job Posting'
          //     ? navigate('PostDetails')
          //     : toggleModal
          // }
          onPress={handleImagePicker}
          style={styles.post}>
          <View style={styles.postView}>
            <Image style={styles.imageview} source={images.camera} />
          </View>
          <Text style={styles.itemtext}>{'Photo/Video'}</Text>
        </Pressable>

        <Pressable
          // onPress={()=>navigate('PostDetails') }
          onPress={toggleJobVisibilityModal}
          style={styles.post}>
          <View style={styles.postView}>
            <Image style={styles.imageview} source={images.briefcase} />
          </View>
          <Text style={styles.itemtext}>{'Job Posting'}</Text>
        </Pressable>

      </View>
      <BottomSheet
        isModal
        heading="Job Category"
        visiblity={jobVisibility}
        setVisibility={toggleJobVisibilityModal}
        children={
          <View>
            <View style={styles.row}>
              <FlatList
                data={jobCategories?.slice(0, 3)}
                numColumns={2}
                renderItem={({ item }) => (
                  <Pressable
                    key={item._id}
                    style={styles.categoryview}
                    onPress={() => {

                     const jobType = item?.typeName == 'Job-requests' ? 'jobRequests' :item?.typeName == 'Purchase-requests'?'purchase':'rental-categories'
                      toggleJobVisibilityModal();
                      setLoading(true)
                      setTimeout(() => {
                        setJobDetail({
                          ...jobDetail,
                          selectedCategoryId: item?._id,
                          jobType
                        })
                        getSubCategoriesData(item?.typeName)
                      }, 1000);
                    }}
                  >
                    <Image
                      style={styles.imageView}
                      source={getIconForType(item.typeName)}
                    />
                    <Text style={styles.categryText}>
                      {item.typeName.replace(/[-_]/g, ' ')}
                    </Text>
                  </Pressable>
                )}
              />
            </View>
          </View>
        }
      />

      <BottomSheet
        isModal
        heading="Select Job Category"
        visiblity={subCategoryModal}
        setVisibility={selectcategory}
        children={
          <View style={styles.categroies}>
            <FlatList
              data={subCategories}
              renderItem={renderItem}
              keyExtractor={(item) => item._id?.toString()}
              contentContainerStyle={{ padding: 20 }}
            />
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default PostJob;
