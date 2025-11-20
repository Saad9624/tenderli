import React, {useEffect} from 'react';

import {LogBox} from 'react-native';
// import OfferStatus from './src/screens/myOffers/offerStatus';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import store, {persistor} from './src/container/store';
import Navigation from './src/navigation';

const App = () => {
  useEffect(() => {
    LogBox.ignoreLogs(['VirtualizedLists should never be nested']);
  }, []);

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {/* <ErrorBoundary> */}
        <Navigation />
        {/* </ErrorBoundary> */}
      </PersistGate>
    </Provider>
  );
};

export default App;
