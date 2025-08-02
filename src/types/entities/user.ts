export interface User {
  username: string;
  email: string;
  dateOfBirth: string;
  gender: string;
  password: string;
  id: number;
}

export interface LoginReponse {
  accessToken: string;
  user: User;
}

export type UserLoggedIn = Pick<User, 'password' | 'email'>;
