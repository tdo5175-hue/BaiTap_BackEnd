IF DB_ID(N'QuanLySinhVienDB') IS NULL
BEGIN
    CREATE DATABASE QuanLySinhVienDB;
END;
GO

USE QuanLySinhVienDB;
GO

IF OBJECT_ID(N'dbo.SinhVien', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.SinhVien
    (
        maSV VARCHAR(5) NOT NULL,
        hoTen NVARCHAR(150) NOT NULL,
        email NVARCHAR(254) NOT NULL,
        maLop NVARCHAR(50) NOT NULL,
        CONSTRAINT PK_SinhVien PRIMARY KEY (maSV)
    );
END
ELSE IF
    (SELECT COUNT(*) FROM sys.columns
     WHERE object_id = OBJECT_ID(N'dbo.SinhVien')) <> 4
    OR EXISTS
    (
        SELECT 1
        FROM (VALUES
            (N'maSV', N'varchar', 5),
            (N'hoTen', N'nvarchar', 300),
            (N'email', N'nvarchar', 508),
            (N'maLop', N'nvarchar', 100)
        ) AS expected(name, typeName, maxLength)
        LEFT JOIN sys.columns AS columnsOnTable
            ON columnsOnTable.object_id = OBJECT_ID(N'dbo.SinhVien')
            AND columnsOnTable.name = expected.name
        LEFT JOIN sys.types AS columnType
            ON columnType.user_type_id = columnsOnTable.user_type_id
        WHERE columnsOnTable.column_id IS NULL
            OR columnType.name <> expected.typeName
            OR columnsOnTable.max_length <> expected.maxLength
            OR columnsOnTable.is_nullable <> 0
    )
    OR NOT EXISTS
    (
        SELECT 1
        FROM sys.key_constraints AS primaryKey
        INNER JOIN sys.index_columns AS keyColumn
            ON keyColumn.object_id = primaryKey.parent_object_id
            AND keyColumn.index_id = primaryKey.unique_index_id
        INNER JOIN sys.columns AS keyColumnDefinition
            ON keyColumnDefinition.object_id = keyColumn.object_id
            AND keyColumnDefinition.column_id = keyColumn.column_id
        WHERE primaryKey.parent_object_id = OBJECT_ID(N'dbo.SinhVien')
            AND primaryKey.type = N'PK'
            AND keyColumnDefinition.name = N'maSV'
            AND keyColumn.key_ordinal = 1
            AND (
                SELECT COUNT(*)
                FROM sys.index_columns AS allKeyColumns
                WHERE allKeyColumns.object_id = primaryKey.parent_object_id
                    AND allKeyColumns.index_id = primaryKey.unique_index_id
                    AND allKeyColumns.key_ordinal > 0
            ) = 1
    )
BEGIN
    THROW 50001, 'dbo.SinhVien already exists with a different schema. No changes were made.', 1;
END;
GO
