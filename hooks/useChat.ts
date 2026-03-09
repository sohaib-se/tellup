import { useSelector } from 'react-redux';
import { RootState } from '@store/redux/rootReducer';

export function useChat() {
  return useSelector((state: RootState) => state.chat);
}
