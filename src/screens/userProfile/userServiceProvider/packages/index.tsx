import React, {useEffect, useState} from 'react';
import {
  FlatList,
  Image,
  Pressable,
  SafeAreaView,
  Text,
  View,
} from 'react-native';
import styles from './styles';

import {NewInput} from '../../../../common';
import {NextBtn} from '..';
import {useDispatch} from 'react-redux';
import {updateServiceData} from '../../../../container/counterSlice';
import {images} from '../../../../utils';

const Packages = ({setCount}) => {
  const dispatch = useDispatch();
  const [basicInfo, setBasicInfo] = useState({
    packageType: 'basicPackage',
    packageName: '',
    packageDescription: '',
    deliveryTime: '',
    packagePrice: '',
    packageTags: [],
    isEnabled: true,
  });
  const [standardPackage, setStandardPackage] = useState({
    packageType: 'standardPackage',
    packageName: '',
    packageDescription: '',
    deliveryTime: '',
    packagePrice: '',
    packageTags: [],
    isEnabled: true,
  });
  const [premiumPackage, setPremiumPackage] = useState({
    packageType: 'premiumPackage',
    packageName: '',
    packageDescription: '',
    deliveryTime: '',
    packagePrice: '',
    packageTags: [],
    isEnabled: true,
  });
  const [basicTags, setBasicTags] = useState([]);
  const [basicInput, setBasicInput] = useState('');

  const [standardTags, setStandardTags] = useState([]);
  const [standardInput, setStandardInput] = useState('');

  const [premiumTags, setPremiumTags] = useState([]);
  const [premiumInput, setPremiumInput] = useState('');

  const handleChange = (key: string) => (value: string) => {
    setBasicInfo(prevInfo => ({
      ...prevInfo,
      [key]: value,
    }));
  };

  const handleChangeStandard = (key: string) => (value: string) => {
    setStandardPackage(prevInfo => ({
      ...prevInfo,
      [key]: value,
    }));
  };

  const handleChangePremium = (key: string) => (value: string) => {
    setPremiumPackage(prevInfo => ({
      ...prevInfo,
      [key]: value,
    }));
  };

  const convertToTag = () => {
    if (basicInput.trim() !== '') {
      setBasicTags([...basicTags, basicInput]);
      setBasicInput('');
    }
  };

  const handleOnSkillRemove = index => (e: any) => {
    const updatedFields = [...basicTags];
    updatedFields.splice(index, 1);
    setBasicTags(updatedFields);
  };

  const convertToTagStandard = () => {
    if (standardInput.trim() !== '') {
      setStandardTags([...standardTags, standardInput]);
      setStandardInput('');
    }
  };

  const handleOnSkillRemoveStandard = index => (e: any) => {
    const updatedFields = [...standardTags];
    updatedFields.splice(index, 1);
    setStandardTags(updatedFields);
  };

  const convertToTagPremium = () => {
    if (premiumInput.trim() !== '') {
      setPremiumTags([...premiumTags, premiumInput]);
      setPremiumInput('');
    }
  };

  const handleOnSkillRemovePremium = index => (e: any) => {
    const updatedFields = [...premiumTags];
    updatedFields.splice(index, 1);
    setPremiumTags(updatedFields);
  };

  useEffect(() => {
    if (basicTags) {
      setBasicInfo({
        ...basicInfo,
        packageTags: basicTags,
      });
    }
  }, [basicTags]);

  useEffect(() => {
    if (standardTags) {
      setStandardPackage({
        ...standardPackage,
        packageTags: standardTags,
      });
    }
  }, [standardTags]);

  useEffect(() => {
    if (premiumTags) {
      setPremiumPackage({
        ...premiumPackage,
        packageTags: premiumTags,
      });
    }
  }, [premiumTags]);

  const handleOnNext = () => {
    console.log('basic', basicInfo);
    const packages = {
      packages: [basicInfo, standardPackage, premiumPackage],
    };
    console.log('packages', packages);

    dispatch(updateServiceData(packages));
    setCount(2);
  };
  return (
    <SafeAreaView style={styles.pageView}>
      <View style={styles.packageView}>
        <View style={styles.packageHeader}>
          <Text style={styles.packageType}>Basic Package</Text>
          <View style={styles.switchView}>
            <Text style={styles.switchText}>Enabled</Text>
          </View>
        </View>

        <NewInput
          onChangeText={handleChange('packageName')}
          placeHolder={'Name your package'}
          header={'Package Name'}
        />
        <NewInput
          isLarge
          multiline
          onChangeText={handleChange('packageDescription')}
          placeHolder={'Describe the details of your offerings'}
          header={'Description'}
        />

        <NewInput
          onChangeText={handleChange('deliveryTime')}
          placeHolder={'Enter days'}
          header={'Delivery Time'}
        />
        <NewInput
          onChangeText={handleChange('packagePrice')}
          showCurrency
          placeHolder={'$5 - $999'}
          header={'Price'}
        />

        <NewInput
          maxLength={5}
          value={basicInput}
          onChangeText={text => setBasicInput(text)}
          onSubmitEditing={convertToTag}
          placeHolder={'Add Tag'}
          header={'Add Tags (max 5 words)'}
        />
        <View style={styles.tagView}>
          <FlatList
            numColumns={3}
            data={basicTags}
            renderItem={({item}, index) => {
              return (
                <Pressable style={styles.skillBtn}>
                  <Text key={index} style={styles.btnText}>
                    {item}
                  </Text>
                  <Pressable onPress={handleOnSkillRemove(index)}>
                    <Image source={images.close} style={styles.close} />
                  </Pressable>
                </Pressable>
              );
            }}
          />
        </View>
      </View>

      <View style={styles.packageView}>
        <View style={styles.packageHeader}>
          <Text style={styles.packageType}>Standard Package</Text>
          <View style={styles.switchView}>
            <Text style={styles.switchText}>Enabled</Text>
          </View>
        </View>

        <NewInput
          onChangeText={handleChangeStandard('packageName')}
          placeHolder={'Name your package'}
          header={'Package Name'}
        />
        <NewInput
          isLarge
          multiline
          onChangeText={handleChangeStandard('packageDescription')}
          placeHolder={'Describe the details of your offerings'}
          header={'Description'}
        />

        <NewInput
          onChangeText={handleChangeStandard('deliveryTime')}
          placeHolder={'Enter days'}
          header={'Delivery Time'}
        />
        <NewInput
          onChangeText={handleChangeStandard('packagePrice')}
          showCurrency
          placeHolder={'$5 - $999'}
          header={'Price'}
        />

        <NewInput
          maxLength={5}
          value={standardInput}
          onChangeText={text => setStandardInput(text)}
          onSubmitEditing={convertToTagStandard}
          placeHolder={'Add Tag'}
          header={'Add Tags (max 5 words)'}
        />
        <View style={styles.tagView}>
          <FlatList
            numColumns={3}
            data={standardTags}
            renderItem={({item}, index) => {
              return (
                <Pressable style={styles.skillBtn}>
                  <Text key={index} style={styles.btnText}>
                    {item}
                  </Text>
                  <Pressable onPress={handleOnSkillRemoveStandard(index)}>
                    <Image source={images.close} style={styles.close} />
                  </Pressable>
                </Pressable>
              );
            }}
          />
        </View>
      </View>

      <View style={styles.packageView}>
        <View style={styles.packageHeader}>
          <Text style={styles.packageType}>Premium Package</Text>
          <View style={styles.switchView}>
            <Text style={styles.switchText}>Enabled</Text>
          </View>
        </View>

        <NewInput
          onChangeText={handleChangePremium('packageName')}
          placeHolder={'Name your package'}
          header={'Package Name'}
        />
        <NewInput
          isLarge
          multiline
          onChangeText={handleChangePremium('packageDescription')}
          placeHolder={'Describe the details of your offerings'}
          header={'Description'}
        />

        <NewInput
          onChangeText={handleChangePremium('deliveryTime')}
          placeHolder={'Enter days'}
          header={'Delivery Time'}
        />
        <NewInput
          onChangeText={handleChangePremium('packagePrice')}
          showCurrency
          placeHolder={'$5 - $999'}
          header={'Price'}
        />

        <NewInput
          maxLength={5}
          value={premiumInput}
          onChangeText={text => setPremiumInput(text)}
          onSubmitEditing={convertToTagPremium}
          placeHolder={'Add Tag'}
          header={'Add Tags (max 5 words)'}
        />
        <View style={styles.tagView}>
          <FlatList
            numColumns={3}
            data={premiumTags}
            renderItem={({item}, index) => {
              return (
                <Pressable style={styles.skillBtn}>
                  <Text key={index} style={styles.btnText}>
                    {item}
                  </Text>
                  <Pressable onPress={handleOnSkillRemovePremium(index)}>
                    <Image source={images.close} style={styles.close} />
                  </Pressable>
                </Pressable>
              );
            }}
          />
        </View>
      </View>

      <NextBtn onPress={handleOnNext} />
    </SafeAreaView>
  );
};

export default Packages;
