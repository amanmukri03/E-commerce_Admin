import { useSelector, useDispatch } from 'react-redux';
import { selectUser, logout } from '../store/authSlice.js';

export default function useAuth() {
  const user = useSelector(selectUser);
  const dispatch = useDispatch();
  return { user, logout: () => dispatch(logout()) };
}
