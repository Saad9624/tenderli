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
}) => {
  return (
    <View>
      <View style={styles.headerview}>
        <Text style={styles.tabHeader}>{tabHeader}</Text>
        {notregister && <Text style={styles.input}>{notregister}</Text>}

        {helpcircle ? (
          <Image style={styles.imageView} source={helpcircle} />
        ) : (
          <Image style={styles.imageView} />
        )}
      </View>
      <View style={styles.container}>
        <TextInput placeholder={placeHolder} style={styles.input} />

        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          {textin && <Text style={styles.textin}>{textin}</Text>}

          {image && <Image style={styles.imageView} source={image}></Image>}
          {changeremove && <Text style={styles.change}>{changeremove}</Text>}
        </View>
      </View>
    </View>
  );
};

export default Input;
