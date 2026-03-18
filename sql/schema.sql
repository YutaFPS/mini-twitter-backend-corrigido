CREATE DATABASE IF NOT EXISTS mini_twitter_db;
USE mini_twitter_db;

CREATE TABLE users (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120),
  email VARCHAR(190) UNIQUE,
  password_hash VARCHAR(255)
);
