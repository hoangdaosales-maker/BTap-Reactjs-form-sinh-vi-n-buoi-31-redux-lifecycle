
import { configureStore } from '@reduxjs/toolkit';
import studentReducer from './studentSlice';

const store = configureStore({
  reducer: {
    studentReducer: studentReducer,
  },
});

// Theo dõi sự thay đổi của Redux Store
store.subscribe(() => {
  const danhSachSinhVien =
    store.getState().studentReducer.danhSachSinhVien;

  // Lưu danh sách sinh viên vào localStorage
  localStorage.setItem(
    'danhSachSinhVien',
    JSON.stringify(danhSachSinhVien)
  );
});

export default store;
