import {Dimensions, PixelRatio, Platform, StatusBar} from 'react-native';
import images from './images';
import colors from './colors';
const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

export const HEIGHT = Dimensions.get('window').height;
export const WIDTH = Dimensions.get('window').width;
export const hasNotch = StatusBar.currentHeight > 24;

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
    image: images.work,
    jobs: 'Consultants',
  },
  {
    image: images.sofa,
    jobs: 'Services',
  },
  {
    image: images.bag,
    jobs: 'Rental',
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
  {
    tabHeading: 'Portfolio',
    isSelected: false,
  },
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
  {
    tabHeading: 'Rental',
    isSelected: false,
  },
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

export const operatorFee = [
  {
    name: 'Hourly',
    desc: 'Receive fee by hour',
    image: images.house,
    isSelected: false,
  },
  {
    name: 'Daily',
    image: images.car,
    desc: 'Receive fee by daily',
    isSelected: false,
  },
  {
    name: 'Weekly',
    image: images.equipment,
    isSelected: false,
    desc: 'Receive fee by weekly',
  },
  {
    name: 'Monthly',
    image: images.equipment,
    isSelected: false,
    desc: 'Receive fee by monthly',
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
