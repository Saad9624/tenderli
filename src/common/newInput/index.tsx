import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import React from 'react';
import {colors, fonts, images} from '../../utils';
import fontSize from '../../utils/fontSize';

type Prop = {
  header?: any;
  placeHolder?: any;
  dropdown?: any;
  multiline?: any;
  isLarge?: any;
  maxWords?: any;
  containerStyle?: any;
  editable?: any;
  pdf?: any;
  inputImage?: any;
  date?: any;
  showPdf?: any;
  isLocation?: any;
  isChange?: any;
  onPressTag?: any;
};

const NewInput = ({
  header,
  placeHolder,
  dropdown,
  multiline,
  isLarge,
  maxWords,
  containerStyle,
  pdf,
  editable,
  date,
  showPdf,
  isLocation,
  isChange,
  inputImage,
  onPressTag,
  onPress,
}: Prop) => {
  return (
    <View style={[styles.container, containerStyle]}>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        <Text style={styles.header}>{header}</Text>
        {header == 'Tagline' && (
          <Pressable onPress={onPressTag}>
            <Image source={images.helpcircle} style={styles.helpCircle} />
          </Pressable>
        )}
      </View>

      <View style={[styles.inputBox]}>
        <TextInput
          onTouchStart={onPress}
          editable={!dropdown && !pdf && !date}
          placeholderTextColor={'#828282'}
          style={[
            styles.inputText,
            {
              minHeight: isLarge ? 120 : undefined,
              lineHeight: isLarge ? 22 : undefined,
              textAlignVertical: isLarge ? 'top' : 'auto',
            },
          ]}
          multiline={multiline}
          placeholder={placeHolder}
        />
        {dropdown && (
          <Pressable>
            <Image style={styles.image} source={images.downArrow} />
          </Pressable>
        )}
        {inputImage && (
          <Pressable>
            <Image style={styles.image} source={inputImage} />
          </Pressable>
        )}
        {pdf && (
          <Pressable>
            <Text style={styles.choose}>Choose</Text>
          </Pressable>
        )}
        {isChange && (
          <Pressable>
            <Text style={styles.isChange}>isChange</Text>
          </Pressable>
        )}
        {date && (
          <Pressable>
            <Image style={styles.calendar} source={images.calendarBlue} />
          </Pressable>
        )}
      </View>
      {showPdf && (
        <View style={styles.pdfView}>
          <View style={styles.row}>
            <Image source={images.pdf} style={styles.pdf} />
            <Text style={styles.pdfName}>House_agreement.pdf</Text>
          </View>

          <Pressable>
            <Image source={images.remove} style={styles.removePdf} />
          </Pressable>
        </View>
      )}
      {maxWords && <Text style={styles.maxWords}>Max 0/750 words</Text>}
      {isLocation && (
        <Text style={styles.useCurrent}>use current location</Text>
      )}
    </View>
  );
};

export default NewInput;

const styles = StyleSheet.create({
  inputBox: {
    borderColor: '#EFEFEF',
    borderWidth: 1,
    width: '100%',
    alignSelf: 'center',
    borderRadius: 5,
    paddingHorizontal: 15,
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  inputText: {
    paddingVertical: 15,
    color: '#828282',
    fontFamily: fonts.regular,
    fontSize: fontSize.small,
    flex: 1,
    paddingRight: 10,
  },
  header: {
    color: 'black',
    fontFamily: fonts.medium,
    fontSize: fontSize.medium,
  },
  container: {
    marginHorizontal: 20,
    marginTop: 15,
  },
  image: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  maxWords: {
    fontStyle: 'italic',
    color: '#828282',
    alignSelf: 'flex-end',
    marginTop: 8,
    fontSize: fontSize.small,
  },
  useCurrent: {
    color: colors.blue,
    marginVertical: 8,
    fontSize: fontSize.small,
    fontFamily: fonts.bold,
    textDecorationLine: 'underline',
  },
  choose: {
    color: colors.blue,
    fontFamily: fonts.bold,
    fontSize: fontSize.small,
    textDecorationLine: 'underline',
  },
  isChange: {
    color: colors.black,
    fontFamily: fonts.bold,
    fontSize: fontSize.small,
    textDecorationLine: 'underline',
  },
  calendar: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  pdfView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  pdfName: {
    color: '#828282',
    fontFamily: fonts.medium,
    fontSize: fontSize.small,
  },
  pdf: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
    marginRight: 10,
  },
  removePdf: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  helpCircle: {
    width: 15,
    height: 15,
    resizeMode: 'contain',
    marginLeft: 10,
    tintColor: colors.blue,
  },
});
