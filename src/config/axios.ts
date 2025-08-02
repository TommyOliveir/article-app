import defaultAxios from 'axios';

const axios = defaultAxios.create({
  baseURL: 'http://localhost:3000',
});

export { axios };
