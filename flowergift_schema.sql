-- FlowerGift: schema khởi đầu cho MySQL / phpMyAdmin
-- Chạy trên database mới. Không lưu mật khẩu dạng văn bản thuần.
CREATE DATABASE IF NOT EXISTS flowergift CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE flowergift;

CREATE TABLE IF NOT EXISTS NguoiDung (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  ho_ten VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  so_dien_thoai VARCHAR(20) NULL,
  mat_khau_hash VARCHAR(255) NOT NULL,
  vai_tro ENUM('khach_hang','quan_tri') NOT NULL DEFAULT 'khach_hang',
  ngay_tao TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS DanhMuc (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  ten_danh_muc VARCHAR(100) NOT NULL UNIQUE,
  mo_ta VARCHAR(500) NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS SanPham (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  danh_muc_id INT UNSIGNED NULL,
  ten_san_pham VARCHAR(180) NOT NULL,
  mo_ta TEXT NULL,
  gia DECIMAL(12,2) NOT NULL DEFAULT 0,
  so_luong_ton INT UNSIGNED NOT NULL DEFAULT 0,
  hinh_anh VARCHAR(255) NULL,
  trang_thai ENUM('dang_ban','ngung_ban') NOT NULL DEFAULT 'dang_ban',
  ngay_tao TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_sanpham_danhmuc FOREIGN KEY (danh_muc_id) REFERENCES DanhMuc(id) ON UPDATE CASCADE ON DELETE SET NULL,
  CONSTRAINT chk_sanpham_gia CHECK (gia >= 0)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS DonHang (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  ma_don VARCHAR(32) NOT NULL UNIQUE,
  nguoi_dung_id BIGINT UNSIGNED NULL,
  ten_nguoi_nhan VARCHAR(120) NOT NULL,
  sdt_nguoi_nhan VARCHAR(20) NOT NULL,
  dia_chi_giao VARCHAR(500) NOT NULL,
  tam_tinh DECIMAL(12,2) NOT NULL DEFAULT 0,
  giam_gia DECIMAL(12,2) NOT NULL DEFAULT 0,
  phi_giao_hang DECIMAL(12,2) NOT NULL DEFAULT 0,
  tong_tien DECIMAL(12,2) NOT NULL DEFAULT 0,
  trang_thai ENUM('cho_xac_nhan','da_xac_nhan','dang_giao','hoan_thanh','da_huy') NOT NULL DEFAULT 'cho_xac_nhan',
  ghi_chu_khach TEXT NULL,
  ghi_chu_quan_tri TEXT NULL,
  ngay_dat TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_donhang_nguoidung FOREIGN KEY (nguoi_dung_id) REFERENCES NguoiDung(id) ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS ChiTietDonHang (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  don_hang_id BIGINT UNSIGNED NOT NULL,
  san_pham_id BIGINT UNSIGNED NULL,
  ten_san_pham_luc_dat VARCHAR(180) NOT NULL,
  don_gia DECIMAL(12,2) NOT NULL,
  so_luong INT UNSIGNED NOT NULL,
  thanh_tien DECIMAL(12,2) NOT NULL,
  CONSTRAINT fk_ctdh_donhang FOREIGN KEY (don_hang_id) REFERENCES DonHang(id) ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_ctdh_sanpham FOREIGN KEY (san_pham_id) REFERENCES SanPham(id) ON UPDATE CASCADE ON DELETE SET NULL,
  CONSTRAINT chk_ctdh_soluong CHECK (so_luong > 0)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS YeuCauThietKe (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nguoi_dung_id BIGINT UNSIGNED NULL,
  don_hang_id BIGINT UNSIGNED NULL,
  loai_hoa VARCHAR(100) NULL,
  noi_dung TEXT NOT NULL,
  duong_dan_hinh VARCHAR(255) NULL,
  trang_thai ENUM('moi','dang_xu_ly','da_hoan_tat','tu_choi') NOT NULL DEFAULT 'moi',
  ghi_chu_quan_tri TEXT NULL,
  ngay_tao TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_yeucau_nguoidung FOREIGN KEY (nguoi_dung_id) REFERENCES NguoiDung(id) ON UPDATE CASCADE ON DELETE SET NULL,
  CONSTRAINT fk_yeucau_donhang FOREIGN KEY (don_hang_id) REFERENCES DonHang(id) ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB;

INSERT IGNORE INTO DanhMuc (ten_danh_muc, mo_ta) VALUES
('Bó hoa','Các bó hoa được gói sẵn'),
('Hoa lẻ','Hoa bán theo từng cành/bông'),
('Hoa chậu','Hoa trồng trong chậu'),
('Hoa thiết kế','Sản phẩm thiết kế theo yêu cầu');
