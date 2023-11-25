import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import {colors, fonts, images} from '../../utils';
import fontSize from '../../utils/fontSize';
import {WIDTH} from '../../utils/contants';
import Modal from 'react-native-modal';

const BottomSheet = ({
  visiblity,
  setVisibility,
  children,
  heading,
  isModal,
}) => {
  return (
    <View>
      <Modal
        backdropColor="#232323"
        backdropTransitionOutTiming={0}
        onBackdropPress={() => setVisibility(false)}
        isVisible={visiblity}
        swipeDirection={['up', 'left', 'right', 'down']}
        style={[
          styles.view,
          {
            justifyContent: isModal ? 'center' : 'flex-end',
            margin: isModal ? 20 : 0,
          },
        ]}>
        <View style={[styles.shareSheet, {width: '100%'}]}>
          <View style={styles.subCatContainer}>
            <Pressable style={styles.closeBtn} onPress={setVisibility}>
              <Image source={images.close} style={styles.helpCircle} />
            </Pressable>
            <Text style={styles.category}>{heading}</Text>
          </View>
          {children}
          <View style={{marginBottom: 40}} />
        </View>
      </Modal>
    </View>
  );
};

export default BottomSheet;

const styles = StyleSheet.create({
  jobrequestView: {
    height: 67,
    width: '90%',
    borderRadius: 12,
    borderColor: colors.jobrequest,
    borderWidth: 1,
    alignSelf: 'center',
    marginTop: 20,
    marginBottom: 10,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  jobrequesttext: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.gray1,
    lineHeight: 19,
  },
  subtext: {
    fontFamily: fonts.semiBold,
    fontSize: 10,
    color: colors.gray3,
    marginTop: 3,
  },
  categorytext: {
    fontFamily: fonts.medium,
    fontSize: 10,
    color: colors.gray1,
    margin: 5,
  },
  categoryView: {
    height: 34,
    width: 127,
    borderRadius: 40,
    borderColor: colors.category,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.category,
    flexDirection: 'row',
  },
  arrowimage: {
    height: 4,
    width: 9,
    resizeMode: 'contain',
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
  subCategoryDropDown: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    position: 'absolute',
    width: '90%',
    zIndex: 999999999999,
    top: 100,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    paddingBottom: 15,
  },
  helpCircle: {
    width: 15,
    height: 15,
    resizeMode: 'contain',
    padding: 5,
  },
  categoryText: {
    color: 'black',
    fontFamily: fonts.regular,
    fontSize: 12,
  },
  followBtn: {
    backgroundColor: 'white',
    borderColor: '#313131',
    borderWidth: 1,
    borderRadius: 20,
  },
  categoryRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    paddingHorizontal: 20,
  },
  followText: {
    paddingHorizontal: 15,
    paddingVertical: 3,
    fontSize: 12,
  },
  shareSheet: {
    backgroundColor: 'white',
    // height: Platform.OS == 'android' ? HEIGHT / 2.2 : HEIGHT / 2.5,
    width: WIDTH / 1.1,
    borderRadius: 20,
    paddingHorizontal: 0,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    paddingTop: 10,
  },
  copyUrl: {
    fontFamily: fonts.regular,
    fontSize: fontSize.medium,
    color: '#4F4F4F',
    paddingVertical: 10,
    lineHeight: 30,
    paddingHorizontal: 20,
    marginTop: 20,
  },
  dock: {
    height: 5,
    width: 70,
    borderRadius: 50,
    alignSelf: 'center',
    backgroundColor: '#8489FC',
  },
  line: {
    backgroundColor: 'black',
    width: '100%',
    height: 1,
    opacity: 0.2,
  },
  image: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  shareOpt: {
    marginVertical: 10,
    alignItems: 'center',
    marginHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 15,
  },
  view: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  category: {
    fontFamily: fonts.semiBold,
    fontSize: fontSize.medium,
    color: colors.black,
  },
  closeBtn: {
    position: 'absolute',
    left: 20,
  },
});
