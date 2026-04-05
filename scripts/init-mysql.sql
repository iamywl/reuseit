-- ReUseIt MySQL 초기화 스크립트
-- 데이터베이스 생성 (이미 MYSQL_DATABASE로 생성되지만 명시적으로)
CREATE DATABASE IF NOT EXISTS reuseit_users CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE reuseit_users;

-- 권한 부여
GRANT ALL PRIVILEGES ON reuseit_users.* TO 'reuseit'@'%';
FLUSH PRIVILEGES;
