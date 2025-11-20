import {
  Dimensions,
  PermissionsAndroid,
  PixelRatio,
  Platform,
  StatusBar,
} from 'react-native';
import images from './images';
import colors from './colors';
const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

export const HEIGHT = Dimensions.get('window').height;
export const WIDTH = Dimensions.get('window').width;
export const hasNotch = StatusBar.currentHeight > 24;
import {launchImageLibrary} from 'react-native-image-picker';
import DocumentPicker from 'react-native-document-picker';

export const hitSlop = {top: 40, right: 40, left: 40, bottom: 40};

const scale = SCREEN_WIDTH / 320;

export function normalize(size) {
  const newSize = size * scale;
  if (Platform.OS === 'ios') {
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
  } else {
    return Math.round(PixelRatio.roundToNearestPixel(newSize)) - 2;
  }
}

export const consultingHeader = [
  {
    image: images.bag,
    jobs: 'Rental',
  },
  {
    image: images.work,
    jobs: 'Consultants',
  },
  {
    image: images.sofa,
    jobs: 'Services',
  },
 
];

export const userTabs = [
  {
    tabHeading: 'About',
    isSelected: true,
  },
  {
    tabHeading: 'Post',
    isSelected: false,
  },
  {
    tabHeading: 'Consultant',
    isSelected: false,
  },
  // {
  //   tabHeading: 'Portfolio',
  //   isSelected: false,
  // },
];

export const companyTabs = [
  {
    tabHeading: 'About',
    isSelected: true,
  },
  {
    tabHeading: 'Posts',
    isSelected: false,
  },
  {
    tabHeading: 'Services',
    isSelected: false,
  },
  // {
  //   tabHeading: 'Rental',
  //   isSelected: false,
  // },
];

export const REviewData = [
  {
    username: 'Emma',
    date: 'April 2023',
    subdetails:
      "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here.",
    userimage: images.emma,
    image: images.languages,
    translate: 'See Translation',
  },
  {
    username: 'Ronald Richards',
    date: 'February 2023',
    subdetails:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    userimage: images.RR,
    image: images.languages,
    translate: 'Translate into original',
  },
  {
    username: 'Jerome Bell',
    date: 'January 2023',
    subdetails:
      'Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for lorem ipsum will uncover many web sites',
    userimage: images.Jbell,
    image: images.languages,
    translate: 'Translate into original',
  },
  {
    username: 'Wade Warren',
    date: 'November 2023',
    subdetails:
      'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form,',
    userimage: images.WWarren,
    image: images.languages,
    translate: 'Translate into original',
  },
];

export const postData = [
  {
    username: 'Saad Khaliq',
    image: images.workplace,
    text: 'Connect',
    designation: 'Project Resource Manager |',
    companyname: 'CEE Solutions',
    monthAgo: '2 months ago',
    logo: images.userSaad,
    description:
      'Prototyping in UX design involves creating simplified versions of digital products to mimic how they will work and feel.',
  },
  {
    username: 'Company User',
    image: images.comunityimage,
    companyname: 'Cargo Line Technologies',
    text: 'Connect',
    monthAgo: '2 months ago',
    logo: images.company,
    description:
      " We've got something special in store for you!Join our super cool Slack community .",
  },
  {
    username: 'Amaze Tech.co',
    companyname: 'IT Services and IT Consulting',
    text: 'Follow',
    monthAgo: '2 months ago',
    description: 'Take our poll and join the discussion.',
  },
];

export const mainCategoryArray = [
  {
    name: 'House Rental',
    image: images.house,
    isSelected: false,
  },
  {
    name: 'Vehicle Rental',
    image: images.car,
    isSelected: false,
  },
  {
    name: 'Equipment Rental',
    image: images.equipment,
    isSelected: false,
  },
];

export const houseDiscount = [
  {
    name: 'New Listing',
    image: images.house,
    desc: 'Offer 20% of your first 3 bookings',
    isSelected: false,
    discount: '20',
  },
  {
    name: 'Weekly Discount',
    image: images.house,
    desc: 'For stays of 7 nights or more',
    isSelected: false,
    discount: '10',
  },
  {
    name: 'Monthly Discount',
    image: images.house,
    desc: 'For stays of 28 nights or more',
    isSelected: false,
    discount: '20',
  },
  {
    name: 'Annual Discount',
    image: images.house,
    desc: 'For stays of  whole year or more',
    isSelected: false,
    discount: '40',
  },
];

export const operatorFee = [
  {
    name: 'Hourly',
    desc: 'Receive fee by hour',
    image: images.house,
    isSelected: false,
    value: 'hourly',
  },
  {
    name: 'Daily',
    image: images.car,
    desc: 'Receive fee by daily',
    isSelected: false,
    value: 'daily',
  },
  {
    name: 'Weekly',
    image: images.equipment,
    isSelected: false,
    desc: 'Receive fee by weekly',
    value: 'weekly',
  },
  {
    name: 'Monthly',
    image: images.equipment,
    isSelected: false,
    desc: 'Receive fee by monthly',
    value: 'monthly',
  },
];

export const subCategories = [
  {
    name: 'Car',
    image: images.house,
    isSelected: false,
  },
  {
    name: 'SUV & Pickup',
    image: images.car,
    isSelected: false,
  },
  {
    name: 'Minivan & Panelvan',
    image: images.equipment,
    isSelected: false,
  },
  {
    name: 'Bus & Minibus',
    image: images.house,
    isSelected: false,
  },
  {
    name: 'Truck & Trailer',
    image: images.car,
    isSelected: false,
  },
  {
    name: 'Construction',
    image: images.equipment,
    isSelected: false,
  },
  {
    name: 'Industry machine',
    image: images.house,
    isSelected: false,
  },
  {
    name: 'Boring & bored pile',
    image: images.car,
    isSelected: false,
  },
  {
    name: 'Agriculture machine',
    image: images.equipment,
    isSelected: false,
  },
];

export const onBoardingContent = [
  {
    id: 1,
    heading: 'Connect Globally',
    subHeading: `Join to connect with professionals worldwide. Expand your network and stay industry-ready.`,
    // image: images.on1
  },
  {
    id: 2,
    heading: 'Build Your Profile',
    subHeading:
      'Highlight skills, experience, and achievements. Stand out and forge meaningful connections.',
    // image: images.on2
  },
  {
    id: 3,
    heading: 'Explore Possibilities',
    subHeading:
      'Find jobs, insights, and tailored content. Engage, share, and advance in your profession.',
    // image: images.on3
  },
];

export const globalContainer = {
  flex: 1,
  backgroundColor: colors.backgroundColor,
};

export const OPTIONS = {
  title: 'Select Image',

  selectionLimit: 3,
  customButtons: [
    {name: 'customOptionKey', title: 'Choose Photo from Custom Option'},
  ],
  storageOptions: {
    skipBackup: true,
    path: 'images',
  },
};

export const handleOpenPicker = callback => {
  launchImageLibrary(OPTIONS, response => {
    if (response.didCancel) {
      console.log('User cancelled image picker');
    } else if (response.error) {
      console.log('ImagePicker Error: ', response.error);
    } else if (response.customButton) {
      console.log('User tapped custom button: ', response.customButton);
    } else {
      console.log('Response = ', response);
      if (callback) {
        callback(response); // Execute the callback with the response if provided
      }
    }
  });
};

export async function requestLocationPermission(callback) {
  try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      {
        title: 'Tenderly',
        message: 'Tenderly needs to access to your location ',
      },
    );
    if (granted === PermissionsAndroid.RESULTS.GRANTED) {
      console.log('You can use the location');
      callback();
    } else {
      console.log('location permission denied');
      alert('Location permission denied');
    }
  } catch (err) {
    console.warn(err);
  }
}


export const pickDocument = async (callback,allowMultiSelection=false)=>{
  const result = await DocumentPicker.pick({
    type:[DocumentPicker.types.pdf],
    allowMultiSelection:allowMultiSelection
  });

  if(result?.name){
    callback(result); 
  }
  
  if (result && result?.length > 0) {
    const docs = result?.map(file => {
      const { name, size, type, uri } = file;
      console.log("==>> Name:", name);
      console.log("==>> URI:", uri);
      return { name, uri };
    });
    console.log("result",result);
    callback(docs); 
  }
}

export const getIconForType = (typeName) => {
  switch (typeName.toLowerCase()) {
    case 'job-requests':
      return images.work;
    case 'rental-requests':
      return images.sofa;
    case 'purchase-requests':
      return images.bag;
    case 'consultants-services':
      return images.consultant; // add in your images.js
    case 'service-services':
      return images.service; // add in your images.js
    default:
      return images.defaultIcon; // fallback
  }
};

// export function userIdExists(data,userId) {
//   return data.some(entry =>
//     entry.recipientId === userId
//   );
// }

export function getStatusesByUserId(data,userId) {
  const statuses = data
    .filter(entry => entry.recipientId === userId)
    .map(entry => entry.status);
    
  return statuses.length ? statuses.join(", ") : "Connect";
}
