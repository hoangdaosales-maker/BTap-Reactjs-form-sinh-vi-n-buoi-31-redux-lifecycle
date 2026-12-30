
import { createSlice } from '@reduxjs/toolkit';

const studentSlice = createSlice({
  name: 'student',

 initialState: {
  danhSachSinhVien:
    JSON.parse(localStorage.getItem('danhSachSinhVien')) || [],
},

  reducers: {
    // 1. Thêm sinh viên
    themSinhVien: (state, action) => {
      state.danhSachSinhVien.push(action.payload);
    },

    // 2. Xóa sinh viên theo mã sinh viên
    xoaSinhVien: (state, action) => {
      state.danhSachSinhVien = state.danhSachSinhVien.filter(
        (sv) => sv.maSV !== action.payload
      );
    },

    // 3. Cập nhật thông tin sinh viên
    capNhatSinhVien: (state, action) => {
  const { maSVBanDau, sinhVien } = action.payload;

  const index = state.danhSachSinhVien.findIndex(
    (sv) => sv.maSV === maSVBanDau
  );

  if (index !== -1) {
    state.danhSachSinhVien[index] = sinhVien;
  }
},
  },
});

export const {
  themSinhVien,
  xoaSinhVien,
  capNhatSinhVien,
} = studentSlice.actions;

export default studentSlice.reducer;
