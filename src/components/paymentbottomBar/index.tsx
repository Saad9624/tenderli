import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import {colors, fonts, images} from '../../utils';
import fontSize from '../../utils/fontSize';

const PaymentBottomBar = ({visitbility, setVisibility, isService}) => {
  const [selected, setSelected] = useState('');
  const toggleModal = () => setVisibility(!visitbility);

  return (
    <View>
      <View style={styles.subCatContainer}>
        <Pressable style={styles.closeBtn} onPress={toggleModal}>
          <Image source={images.close} style={styles.helpCircle} />
        </Pressable>
        <Text style={styles.category}>Select Date</Text>
      </View>
      <Pressable style={styles.nextBtn}>
        <Text style={styles.selectText}>{isService ? 'Next' : 'Select'}</Text>
      </Pressable>
    </View>
  );
};

export default PaymentBottomBar;
const styles = StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  subCatContainer: {
    borderBottomColor: '#D9D9D9',
    borderBottomWidth: 1,
    paddingVertical: 15,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: 20,
    width: '100%',
  },
  helpCircle: {
    width: 12,
    height: 12,
    resizeMode: 'contain',
  },
  category: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
  },
  closeBtn: {
    position: 'absolute',
    left: 20,
  },
  nextBtn: {
    backgroundColor: 'black',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    marginTop: 40,
    marginVertical: 20,
  },
  selectText: {
    color: 'white',
    padding: 10,
    paddingHorizontal: 40,
    fontFamily: fonts.semiBold,
    fontSize: fontSize.small,
  },
});
