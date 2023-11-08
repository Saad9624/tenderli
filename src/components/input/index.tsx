import {Text, Image, TextInput, View} from 'react-native';
import React from 'react';
import styles from './styles';

const Input = ({
  placeHolder,
  tabHeader,
  image,
  helpcircle,
  textin,
  notregister,
  changeremove,
  headrefontsize,
  borderheight,
  borderColor,
  textcolor,
  textfontsize,
  imageHeight,
  imageWidth,
  sidetextcolor,
  tintcolor,
}) => {
  return (
    <View>
      <View style={styles.headerview}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Text
            style={[
              styles.tabHeader,
              {
                fontSize: headrefontsize,
              },
            ]}>
            {tabHeader}
          </Text>

          {helpcircle ? (
            <Image style={styles.helpcircleimage} source={helpcircle} />
          ) : (
            <Image style={styles.helpcircleimage} />
          )}
        </View>
        {notregister && <Text style={styles.register}>{notregister}</Text>}
      </View>
      <View
        style={[
          styles.container,
          {
            height: borderheight,
            borderColor: borderColor,
          },
        ]}>
        <TextInput
          placeholder={placeHolder}
          placeholderTextColor={'#828282'}
          style={[
            styles.input,
            {
              color: textcolor,
              fontSize: textfontsize,
            },
          ]}
        />

        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          {textin && <Text style={styles.textin}>{textin}</Text>}

          {image && (
            <Image
              style={[
                styles.imageView,
                {
                  height: imageHeight,
                  width: imageWidth,
                  tintColor: tintcolor,
                },
              ]}
              source={image}></Image>
          )}
          {changeremove && (
            <Text
              style={[
                styles.change,
                {
                  color: sidetextcolor,
                },
              ]}>
              {changeremove}
            </Text>
          )}
        </View>
      </View>
    </View>
  );
};

export default Input;
