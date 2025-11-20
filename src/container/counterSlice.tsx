import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  value: 110,
  user: {},
  token: '',
  profileImage: '',
  location: {
    lat: 0,
    long: 0,
    address: '',
  },
  service: {},
  rentalModule: {},
  connectionList:[],
};

export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: state => {
      state.value += 1;
    },
    decrement: state => {
      state.value -= 1;
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    },
    setUser: (state, {payload}) => {
      state.user = payload;
    },
    setToken: (state, {payload}) => {
      state.token = payload;
    },
    setProfileImage: (state, {payload}) => {
      state.profileImage = payload;
    },
    setLocation: (state, {payload}) => {
      state.location = payload;
    },
    updateServiceData: (state, {payload}) => {
      console.log('payload', payload);
      state.service = {...state.service, ...payload};
      // state.service = {...state.service, payload};
    },
    updateRentalModule: (state, {payload}) => {
      state.rentalModule = {...state.rentalModule, ...payload};
    },
    setConnectionList: (state, {payload}) => {
      state.connectionList = payload;
    },
    emptyRentalModule: (state, {payload}) => {
      console.log('payload', payload);
      state.rentalModule = {};
    },
    emptyServiceData: (state, {payload}) => {
      console.log('payload', payload);
      state.service = {};
      // state.service = {...state.service, payload};
    },
    // updateExtraDescription: (state, action) => {
    //   const {index, extraDescription} = action.payload;
    //   state.template[index].extraDescription = extraDescription;
    // },
    // updateAnswers: (state, action) => {
    //   const {index, newAnswers} = action.payload;
    //   state.template[index].oldAnswers = state.template[index].oldAnswers
    //     ? state.template[index].oldAnswers
    //     : state.template[index].answers;
    //   newAnswers;
    //   state.template[index].answers = newAnswers;
    // },
    // updateScore: (state, action) => {
    //   const {index, maintainanceScore} = action.payload;
    //   state.template[index].maintainanceScore = maintainanceScore;
    // },
    // checkIfAnswerUpdated: (state, action) => {
    //   const {index, checkIfAnswerUpdated} = action.payload;
    //   state.template[index].checkIfAnswerUpdated = checkIfAnswerUpdated;
    // },
    // updateImage: (state, action) => {
    //   const {index, image} = action.payload;
    //   state.template[index].imageUpload = image;
    // },
  },
});

export const {
  increment,
  decrement,
  incrementByAmount,
  setUser,
  setProfileImage,
  setLocation,
  setToken,
  emptyServiceData,
  updateRentalModule,
  emptyRentalModule,
  // updateExtraDescription,
  // setTemplate,
  // updateAnswers,
  // updateScore,
  // updateImage,
  // checkIfAnswerUpdated,
  updateServiceData,
  setConnectionList
} = counterSlice.actions;
export const counterValue = (state: any) => state.CounterReducer.value;
export const USER = (state: any) => state.CounterReducer.user;
export const ProfileImage = (state: any) => state.CounterReducer.profileImage;
export const Loc = (state: any) => state.CounterReducer.location;
export const Token = (state: any) => state.CounterReducer.token;
export const ServiceData = (state: any) => state.CounterReducer.service;
export const RentalModule = (state: any) => state.CounterReducer.rentalModule;
export const ConnectionList = (state: any) => state.CounterReducer.connectionList;

export default counterSlice.reducer;
