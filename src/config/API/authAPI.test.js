import { authAPI } from './authAPI';

describe('authAPI', () => {
  const mockUserData = {
    email: 'test2@gmail.om',
    password: 'password',
    username: 'wertywerty',
    dob: '1991-02-28',
    gender: 'male',
    id: 4,
  };

  describe('register user', () => {
    test('should return regsitered user data', async () => {
      const response = await authAPI.registerUserAPI(mockUserData);

      expect(response.data).toEqual(mockUserData);
    });
  });
  describe('login user', () => {
    test('should return login user data', async () => {
      const response = await authAPI.logInUserAPI({
        email: 'test2@gmail.om',
        password: 'password',
      });

      expect(response.data).toEqual({
        email: 'test2@gmail.om',
        password: 'password',
      });
    });
  });
});
