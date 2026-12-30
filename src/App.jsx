import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  themSinhVien,
  xoaSinhVien,
  capNhatSinhVien
} from './store/studentSlice';

function App() {
  // Lấy danh sách sinh viên từ Redux Store
  const danhSachSinhVien = useSelector(
    (state) => state.studentReducer.danhSachSinhVien
  );
  const [maSVBanDau, setMaSVBanDau] = useState('');

  // Theo dõi sự thay đổi của danh sách sinh viên
useEffect(() => {
  console.log('Danh sách sinh viên đã thay đổi:');
  console.log(danhSachSinhVien);
}, [danhSachSinhVien]);

  // Quản lý từ khóa tìm kiếm
const [tuKhoa, setTuKhoa] = useState('');

  // Lọc danh sách sinh viên theo mã hoặc họ tên
const danhSachSinhVienLoc = danhSachSinhVien.filter((sv) =>
  sv.maSV.toLowerCase().includes(tuKhoa.toLowerCase()) ||
  sv.hoTen.toLowerCase().includes(tuKhoa.toLowerCase())
);

  // Gửi action lên Redux
  const dispatch = useDispatch();

  // Quản lý dữ liệu nhập trên Form
  const [sinhVien, setSinhVien] = useState({
    maSV: '',
    hoTen: '',
    soDienThoai: '',
    email: '',
  });
  const [dangCapNhat, setDangCapNhat] = useState(false);


  const handleChange = (event) => {
  const { name, value } = event.target;

  setSinhVien({
    ...sinhVien,
    [name]: value,
  });
};

const handleDelete = (maSV) => {
  const xacNhan = window.confirm(
    `Bạn có chắc muốn xóa sinh viên ${maSV} không?`
  );

  if (xacNhan) {
    dispatch(xoaSinhVien(maSV));
    alert('Xóa sinh viên thành công!');
  }
};

  const handleEdit = (sv) => {
  setSinhVien(sv);
  setMaSVBanDau(sv.maSV);
  setDangCapNhat(true);
};

const handleSubmit = () => {
  // Kiểm tra dữ liệu nhập
  if (
    !sinhVien.maSV.trim() ||
    !sinhVien.hoTen.trim() ||
    !sinhVien.soDienThoai.trim() ||
    !sinhVien.email.trim()
  ) {
    alert('Vui lòng nhập đầy đủ thông tin sinh viên!');
    return;
  }

  // Kiểm tra định dạng số điện thoại
const regexPhone = /^0\d{9}$/;

if (!regexPhone.test(sinhVien.soDienThoai.trim())) {
  alert('Số điện thoại phải có 10 chữ số và bắt đầu bằng số 0!');
  return;
}

// Kiểm tra định dạng email
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!regexEmail.test(sinhVien.email.trim())) {
  alert('Email không đúng định dạng!');
  return;
}

 // Kiểm tra thông tin có bị trùng với sinh viên khác không
const sinhVienTrung = danhSachSinhVien.some((sv) => {
  // Bỏ qua chính sinh viên đang được cập nhật
  if (dangCapNhat && sv.maSV === maSVBanDau) {
    return false;
  }

  return (
    sv.maSV.trim().toLowerCase() ===
      sinhVien.maSV.trim().toLowerCase() ||

    sv.soDienThoai.trim() ===
      sinhVien.soDienThoai.trim() ||

    sv.email.trim().toLowerCase() ===
      sinhVien.email.trim().toLowerCase()
  );
});

if (sinhVienTrung) {
  alert('Mã sinh viên, số điện thoại hoặc email đã tồn tại!');
  return;
}

  // Gửi dữ liệu lên Redux Storedispatch(
  
  if (dangCapNhat) {
  dispatch(
    capNhatSinhVien({
      maSVBanDau,
      sinhVien,
    })
  );

  alert('Cập nhật sinh viên thành công!');
} else {
  dispatch(themSinhVien(sinhVien));
  alert('Thêm sinh viên thành công!');
}
setSinhVien({
  maSV: '',
  hoTen: '',
  soDienThoai: '',
  email: '',
});

setDangCapNhat(false);

  // Xóa dữ liệu trên Form sau khi thêm
  setSinhVien({
    maSV: '',
    hoTen: '',
    soDienThoai: '',
    email: '',
  });
};
  return (
<div className="min-h-screen bg-slate-100 p-4 md:p-8">
    <div className="mx-auto max-w-6xl rounded-2xl bg-white p-6 shadow-xl md:p-10">

     <div className="mb-8 text-center">
  <h1 className="text-3xl font-bold text-slate-800">
    QUẢN LÝ SINH VIÊN
  </h1>

  <h2 className="mt-2 text-xl font-semibold text-blue-600">
    STUDENT MANAGEMENT SYSTEM
  </h2>
</div>

      <div className="grid grid-cols-2 gap-6">

       <div>
  <label className="mb-2 block font-semibold">
    Mã SV
  </label>
  <input
    type="text"
    name="maSV"
    value={sinhVien.maSV}
    onChange={handleChange}
    className="w-full rounded border p-2"
    placeholder="Nhập mã sinh viên"
  />
</div>

<div>
  <label className="mb-2 block font-semibold">
    Họ tên
  </label>
  <input
    type="text"
    name="hoTen"
    value={sinhVien.hoTen}
    onChange={handleChange}
    className="w-full rounded border p-2"
    placeholder="Nhập họ tên"
  />
</div>

<div>
  <label className="mb-2 block font-semibold">
    Số điện thoại
  </label>
  <input
    type="text"
    name="soDienThoai"
    value={sinhVien.soDienThoai}
    onChange={handleChange}
    className="w-full rounded border p-2"
    placeholder="Nhập số điện thoại"
  />
</div>

<div>
  <label className="mb-2 block font-semibold">
    Email
  </label>
  <input
    type="email"
    name="email"
    value={sinhVien.email}
    onChange={handleChange}
    className="w-full rounded border p-2"
    placeholder="Nhập email"
  />
</div>
      </div>

     <button
  type="button"
  onClick={handleSubmit}
  className="mt-6 rounded bg-green-600 px-6 py-3 font-bold text-white hover:bg-green-700"
>
  {dangCapNhat ? 'CẬP NHẬT SINH VIÊN' : 'THÊM SINH VIÊN'}
</button>
{/* DANH SÁCH SINH VIÊN */}
<div className="mt-10">
  <h2 className="mb-4 text-xl font-bold text-slate-800">
    DANH SÁCH SINH VIÊN
  </h2>

  <input
  type="text"
  value={tuKhoa}
  onChange={(e) => setTuKhoa(e.target.value)}
  placeholder="Tìm theo mã sinh viên hoặc họ tên..."
  className="mb-4 w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
/>

  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-slate-300">
      <thead className="bg-slate-800 text-white">
        <tr>
          <th className="border p-3">Mã SV</th>
          <th className="border p-3">Họ tên</th>
          <th className="border p-3">Số điện thoại</th>
          <th className="border p-3">Email</th>
          <th className="border p-3">Thao tác</th>
        </tr>
      </thead>

      <tbody>
        {danhSachSinhVienLoc.map((sv) => (
          <tr key={sv.maSV} className="text-center hover:bg-slate-100">
            <td className="border p-3">{sv.maSV}</td>
            <td className="border p-3">{sv.hoTen}</td>
            <td className="border p-3">{sv.soDienThoai}</td>
            <td className="border p-3">{sv.email}</td>
            <td className="border p-3 text-center">
  <div className="flex justify-center gap-2">
    <button
      onClick={() => handleEdit(sv)}
      className="rounded bg-blue-600 px-3 py-2 text-white hover:bg-blue-700"
    >
      Cập nhật
    </button>

    <button
      onClick={() => handleDelete(sv.maSV)}
      className="rounded bg-red-600 px-3 py-2 text-white hover:bg-red-700"
    >
      Xóa
    </button>
  </div>
</td>
          </tr>
        ))}

        
{danhSachSinhVienLoc.length === 0 && (
  <tr>
    <td
      colSpan="5"
      className="border p-4 text-center text-slate-500"
    >
      {tuKhoa
        ? 'Không tìm thấy sinh viên phù hợp!'
        : 'Chưa có sinh viên nào!'}
    </td>
  </tr>
)}

      </tbody>
    </table>
  </div>
</div>


    </div>
  </div>
);
}

export default App;