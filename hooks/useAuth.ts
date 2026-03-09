import { useSelector } from 'react-redux';
import { RootState } from '@store/redux/rootReducer';

export function useAuth() {
  return useSelector((state: RootState) => state.auth);
}
