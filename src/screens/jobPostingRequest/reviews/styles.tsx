import {StyleSheet} from 'react-native';
import {colors, fonts} from '../../../utils';

export default StyleSheet.create({
  pageView: {
    backgroundColor: colors.white,
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  ratingstar: {
    height: 20,
    width: 20,
    resizeMode: 'contain',
  },
  ratingText: {
    fontFamily: fonts.bold,
    fontSize: 20,
    color: colors.black,
    paddingLeft: 5,
  },
  commentBoxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderColor: '#e0e0e0',
    paddingVertical:20
  },
  
  commentInput: {
    flex: 1,
    padding: 10,
    backgroundColor: '#f1f1f1',
    borderRadius: 10,
    paddingVertical:10,
    minHeight:50,
    alignItems:'center',
  },
  
  sendButton: {
    marginLeft: 10,
    backgroundColor: '#007AFF',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 10,
    minHeight:50,
    alignItems:'center',
    justifyContent:'center'
  },
  noCommentsWrapper: {
    flex: 1,                     // Full height of the screen
    justifyContent: 'center',    // Center vertically
    alignItems: 'center',        // Center horizontally
    paddingHorizontal: 20,   
  },
  
  noCommentsText: {
    fontSize: 16,
    color: '#666',               // Soft gray, like Facebook
    fontWeight: '500',
  },
});
