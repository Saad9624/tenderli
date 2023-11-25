import {createNavigationContainerRef} from '@react-navigation/native';
export const navigationRef = createNavigationContainerRef();

export const navigate = (name: string, params?: object) => (e: any) => {
  navigationRef.navigate(name, params);
};

export const goBack = () => {
  navigationRef.goBack();
};

export function navigateReplace(name: string, params: object) {
  navigationRef.replace(name, params);
}
export function getCurrentRoute() {
  let route = navigationRef.getCurrentRoute();
  return route;
}
