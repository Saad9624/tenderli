import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  messagebox: {
    height: 138,
    width: 350,
    borderColor: colors.jobrequest,
    borderWidth: 1,
    alignSelf: 'center',
    marginVertical: 10,
    borderRadius: 5,
  },
});
