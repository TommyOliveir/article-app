import { useAppSelector } from 'store/hooks';

export function useAuth() {
  const userToken = useAppSelector((state) => state.auth.token);

  return userToken;
}
