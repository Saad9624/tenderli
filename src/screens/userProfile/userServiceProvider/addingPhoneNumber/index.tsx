import React from 'react';
import styles from './styles';
import {SafeAreaView} from 'react-native';
import {Input, ProfileHeader, UserBottomTab} from '../../../../components';
import StepCount from '../../../../components/stepCount';
import {colors, images} from '../../../../utils';

const AddingPhoneNumber = () => {
  return (
    <SafeAreaView style={styles.pageView}>
      <Input
        notregister="(Not registered)"
        placeHolder="Add Phone Number"
        tabHeader="Phone Number "
        headrefontsize={12}
        borderheight={50}
        borderColor={colors.category}
        textcolor={colors.gray3}
        textfontsize={12}
      />
    </SafeAreaView>
  );
};

export default AddingPhoneNumber;
