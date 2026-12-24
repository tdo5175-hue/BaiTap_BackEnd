USE QuanLySinhVienDB;
GO

IF OBJECT_ID(N'dbo.SinhVien', N'U') IS NULL
BEGIN
    THROW 50002, 'dbo.SinhVien does not exist. Run 01-quan-ly-sinh-vien.sql first.', 1;
END;
GO

IF NOT EXISTS (SELECT 1 FROM dbo.SinhVien WHERE maSV = 'SV001')
BEGIN
    INSERT INTO dbo.SinhVien (maSV, hoTen, email, maLop)
    VALUES ('SV001', N'Minh Nhật', N'minhnhat@example.com', N'25CT114');
END;

IF NOT EXISTS (SELECT 1 FROM dbo.SinhVien WHERE maSV = 'SV002')
BEGIN
    INSERT INTO dbo.SinhVien (maSV, hoTen, email, maLop)
    VALUES ('SV002', N'Trần Thị Bình', N'binhtt@example.com', N'25CT114');
END;
GO

SELECT maSV, hoTen, email, maLop
FROM dbo.SinhVien
WHERE maSV IN ('SV001', 'SV002')
ORDER BY maSV;
GO
