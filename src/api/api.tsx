import {_DELETE, _GET, _POST, _POST_M, _PUT, _PUT_M} from './httpRequests';
import {Base_Url} from './urls';

export const loginApi = token => {
  const url = `${Base_Url}${'users/authenticate'}`;
  return _POST(url, token);
};
export const registerUser = token => {
  const url = `${Base_Url}${'users/register'}`;
  return _POST(url, token);
};

export const createCompany = body => {
  const url = `${Base_Url}${'users/create-company'}`;
  return _POST_M(url, body, 'token');
};

export const createService = body => {
  const url = `${Base_Url}${'service/create-service'}`;
  return _POST(url, body, 'token');
};

export const getCategories = token => {
  const url = `${Base_Url}${'category/get-categories'}`;
  return _GET(url, token);
};

export const uploadImageToServer = body => {
  const url = `${Base_Url}${'document/upload-document'}`;
  return _POST_M(url, body, '');
};

export const getLoggedInDetails = token => {
  const url = `${Base_Url}${'users/getLoggedInUserDetails'}/${token}`;
  return _GET(url, token);
};

export const edituser = (body, id) => {
  const url = `${Base_Url}${'users/profile'}/${id}`;
  return _PUT_M(url, body, 'token');
};

export const getRentalCategories = () => {
  const url = `${Base_Url}${'rental/rental-categories'}`;
  return _GET(url, 'token');
};

export const getAllRentals = id => {
  const url = `${Base_Url}${'rental/all-rentals'}/${id}`;
  return _GET(url, 'token');
};

export const getAllServices = id => {
  const url = `${Base_Url}${'service/all-services'}/${id}`;
  return _GET(url, 'token');
};

// /////////////////
export const getTemplates = token => {
  const url = `${Base_Url}${'template/get-all-questionnaires'}`;
  return _GET(url, token);
};

export const getTemplateDetail = (body, token) => {
  const url = `${Base_Url}${'template/get-questionnaire/'}${body}`;
  return _GET(url, token);
};
export const getListOfRentals = () => {
  const url = `${Base_Url}${'rental/house-rental/'}`;
  return _GET(url, 'token');
};

export const SAVE_HOUSE_RENTAL = (body, token, urlEnd) => {
  const url = `${Base_Url}${urlEnd}`;
  return _POST(url, body, token);
};

export const saveAnswer = (body, token) => {
  const url = `${Base_Url}${'memberssave/save-answers'}`;
  return _POST(url, body, token);
};
export const editAnswer = (id, body, token) => {
  const url = `${Base_Url}${'memberssave/edit-answers'}/${id}`;
  return _PUT(url, body);
};

export const uploadQuestionImage = body => {
  const url = `${Base_Url}${'memberssave/upload-user-image'}`;
  return _POST_M(url, body, '');
};
export const getPdf = (userId, templatedId) => {
  const url = `${Base_Url}${'memberssave/get-report/'}${userId}/${templatedId}`;
  return _GET(url, '');
};

export const getList = body => {
  const url = `${Base_Url}${'memberssave/get-answers'}/${body}`;
  return _GET(url, body);
};

export const getRecentlyAddedAccounts = token => {
  const url = `${Base_Url}${'public/api/admin/dashboard'}`;
  return _POST(url, token);
};

export const getAllEmloyees = token => {
  const url = `${Base_Url}${'public/api/admin/employees'}`;
  return _GET(url, token);
};

export const getAllJobs = token => {
  const url = `${Base_Url}${'public/api/admin/jobs'}`;
  return _GET(url, token);
};
export const addEmployee = (token, body) => {
  const url = `${Base_Url}${'public/api/admin/add-employee'}`;
  return _POST_M(url, body, token);
};
export const getDetailOfTemplate = body => {
  const url = `${Base_Url}${'memberssave/get-answers-by-id/'}${body}`;
  return _GET(url, body);
};

export const updateEmp = (token, body) => {
  console.log('updateEmp', body);
  const url = `${Base_Url}${'public/api/admin/update-employee'}`;
  return _POST_M(url, body, token);
};

export const addJob = (token, body) => {
  const url = `${Base_Url}${'public/api/admin/add-job'}`;
  return _POST_M(url, body, token);
};

export const addVenue = (token, body) => {
  const url = `${Base_Url}${'public/api/admin/add-venue'}`;
  return _POST_M(url, body, token);
};
export const updateVenue = (token, body) => {
  const url = `${Base_Url}${'public/api/admin/update-venue'}`;
  return _POST_M(url, body, token);
};
export const getAllVenue = () => {
  const url = `${Base_Url}${'public/api/admin/venues'}`;
  return _GET(url, 'token');
};
export const getAllStreams = (userId,token) => {
  let url = `${Base_Url}${'api/tweets'}`;
  if (userId) {
    url += `?userId=${userId}`;
  }
 
  return _GET(url, 'token');
};
export const getNotifications = () => {
  const url = `${Base_Url}${'public/api/admin/notifications'}`;
  return _GET(url, 'token');
};
export const getPayments = body => {
  const url = `${Base_Url}${'public/api/admin/employee-payments'}`;
  return _POST(url, body, 'token');
};

export const updateAdminProfile = (token, body) => {
  const url = `${Base_Url}${'public/api/admin/update-profile'}`;
  return _POST_M(url, body, token);
};
export const blockEmployee = (token, body) => {
  const url = `${Base_Url}${'public/api/admin/block-employee'}`;
  return _POST(url, body, token);
};
export const deleteEmployee = (token, body) => {
  const url = `${Base_Url}${'public/api/admin/delete-employee'}`;
  return _POST(url, body, token);
};
export const blockJob = (token, body) => {
  const url = `${Base_Url}${'public/api/admin/block-job'}`;
  return _POST(url, body, token);
};
export const deleteJob = (token, body) => {
  console.log('body', body);

  const url = `${Base_Url}${'public/api/admin/delete-job'}`;
  return _POST(url, body, token);
};


export const likeStream = (body,id) => {
  const url = `${Base_Url}${`api/tweets/${id}/like`}`;
  return _POST(url, body, 'token');
};
export const postJob = (body) => {
  const url = `${Base_Url}${`jobs/add-job-posting`}`;
  return _POST(url, body, 'token');
};

export const unlikeStream = (body,id) => {
  const url = `${Base_Url}${`api/tweets/${id}/unlike`}`;
  return _DELETE(url, body, 'token');
};


export const createStream = (body) => {
  const url = `${Base_Url}${`api/tweets`}`;
  return _POST_M(url, body, 'token');
};

export const getAllJobsByFilter = (jobType,limit,cursor,categoryId) => {

  const url = `${Base_Url}${`jobs/get-all-jobs?serviceType=${jobType}&limit=${limit}&cursor=${cursor}&categoryId=${categoryId}`}`;
  return _GET(url, 'token');
};

export const getJobCategory = () => {
  const url = `${Base_Url}${'category/get-modules'}`;
  return _GET(url, '');
};

export const getSubCategories = (jobCategory) => {
  const url = `${Base_Url}${`category/get-categories?modelName=${jobCategory}`}`;
  return _GET(url, '');
};



export const getCategoriesofSubCategories = (categoryId) => {

  const url = `${Base_Url}${`category/get-subcategories/${categoryId}`}`;
  return _GET(url, '');
};


export const getRentalServiceListing = (categoryId) => {
  let url = `${Base_Url}${`service-listing/rental?serviceType=Rental&limit=16`}`;
  if (categoryId) {
    url += `&categoryId=${categoryId}`;
  }
  return _GET(url, '');
};

export const getServiceListing = (serviceType:'serviceProvider' | 'onlineConsultancy', categoryId) => {
  let url = `${Base_Url}${`service-listing/list?serviceType=${serviceType}&limit=16`}`;
  if (categoryId) {
    url += `&categoryId=${categoryId}`;
  }
  return _GET(url, '');
};

export const postComment = (body,tweetId,token) => {
  const url = `${Base_Url}${`api/tweets/${tweetId}/comments`}`;
  return _POST(url, body, token);
};


export const sendConnectionRequest = (body,token) => {
  const url = `${Base_Url}${`connections/send`}`;
  return _POST(url, body, token);
};

export const getConnectionsRequests = (token) => {
  const url = `${Base_Url}${`connections/my-connections`}`;
  return _GET(url, token);
};

export const getUserDetail = (slug,token) => {
  const url = `${Base_Url}${`users/in/${slug}`}`;
  return _GET(url, token);
};

export const getCompanyDetail = (slug,token) => {
  const url = `${Base_Url}${`company/in/${slug}`}`;
  return _GET(url, token);
};

export const getAllStreamsForCompany = (companyId,token) => {
  let url = `${Base_Url}${'company/tweets'}`;
  if (companyId) {
    url += `?companyId=${companyId}`;
  }
 
  return _GET(url, 'token');
};

export const getCompanyServices = (companyId) => {
  let url = `${Base_Url}${`company/services?companyId=${companyId}`}`;
  return _GET(url, 'token');
};

export const getCountry = () => {
  let url = `${Base_Url}${`country/countries`}`;
  return _GET(url, 'token');
};

export const getCityBasedOnCountry = (countryId) => {
  let url = `${Base_Url}${`country/cities?countryId=${countryId}`}`;
  return _GET(url, 'token');
};