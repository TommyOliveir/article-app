import { LoginReponse, User, UserLoggedIn } from 'types/entities/user';
import { axios } from '../axios';

class AuthAPI {
  async registerUserAPI(values: Partial<User>) {
    return axios.post<LoginReponse>('/register', {
      username: values.username,
      email: values.email,
      dob: values.dateOfBirth,
      gender: values.gender,
      password: values.password,
    });
  }

  async logInUserAPI(values: UserLoggedIn) {
    return axios.post<LoginReponse>('/login', {
      email: values.email,
      password: values.password,
    });
  }
}

const authAPI = new AuthAPI();

export { authAPI };
