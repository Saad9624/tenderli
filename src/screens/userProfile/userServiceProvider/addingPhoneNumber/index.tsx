import React, {useState} from 'react';
import styles from './styles';
import {SafeAreaView} from 'react-native';
import {Input, ProfileHeader, UserBottomTab} from '../../../../components';
import StepCount from '../../../../components/stepCount';
import {colors, images} from '../../../../utils';
import {useDispatch, useSelector} from 'react-redux';
import {USER, updateServiceData} from '../../../../container/counterSlice';
import {NextBtn} from '..';
import {NewInput} from '../../../../common';

const AddingPhoneNumber = ({setCount}) => {
  const user = useSelector(USER);
  const dispatch = useDispatch();
  const [verified, setVerified] = useState(user.phone);
  console.log('user', user.phone);

  const handleNext = () => {
    console.log('');
    if (verified == '') return alert('Enter Phone Number');

    dispatch(updateServiceData({verifyPhoneNumber: verified}));
    setCount(7);
  };

  const handleChange = e => setVerified(e);

  return (
    <SafeAreaView style={styles.pageView}>
      <NewInput
        onChangeText={handleChange}
        placeHolder={user.phone}
        header="Phone Number "
        headrefontsize={12}
        borderheight={50}
        borderColor={colors.category}
        textcolor={colors.gray3}
        textfontsize={12}
      />

      <NextBtn onPress={handleNext} />
    </SafeAreaView>
  );
};

export default AddingPhoneNumber;
