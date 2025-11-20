import axios from 'axios';

export const _POST = async (endPoint, body, token?: any) => {
  try {
    const result = await axios.post(endPoint, body, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return result;
  } catch (e) {
    return e.response;
  }
};

export const _POST_M = async (endPoint, body, token) => {
  try {
    const result = await axios.post(endPoint, body, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      },
    });

    return result;
  } catch (e) {
    return e.response;
  }
};

export const _PUT_M = async (endPoint, body, token) => {
  try {
    const result = await axios.put(endPoint, body, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return result;
  } catch (e) {
    return e.response;
  }
};

export const _GET = async (endPoint, token) => {
  try {
    const result = await axios.get(endPoint, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return result;
  } catch (e) {
    return e.response;
  }
};

export const _PUT = async (endPoint, body) => {
  try {
    const result = await axios.put(endPoint, body, {
      // headers: getHeader(),
    });

    return result;
  } catch (e) {
    return e.response;
  }
};

export const _DELETE = async (endPoint, body, token) => {
  console.log('body', body);
  try {
    const result = await axios.delete(endPoint, {
      data: body,
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    // const result = await axios.delete(endPoint, {
    //   params: body,
    //   headers: {
    //     Authorization: `Bearer ${token}`,
    //     "Content-Type": "multipart/form-data"
    //   },
    //   data: body,
    // });

    return result;
  } catch (e) {
    return e.response;
  }
};
