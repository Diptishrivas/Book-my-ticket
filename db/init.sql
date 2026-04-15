-- ==========================================
-- Book My Ticket — Database Schema & Seed Data
-- ==========================================

-- 1. Users table
CREATE TABLE IF NOT EXISTS users (
    id          SERIAL PRIMARY KEY,
    name        VARCHAR(50)  NOT NULL,
    email       VARCHAR(255) NOT NULL UNIQUE,
    password    VARCHAR(255) NOT NULL,
    role        VARCHAR(10)  NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    refresh_token TEXT,
    created_at  TIMESTAMP DEFAULT NOW(),
    updated_at  TIMESTAMP DEFAULT NOW()
);

-- 2. Movies table
CREATE TABLE IF NOT EXISTS movies (
    id          SERIAL PRIMARY KEY,
    title       VARCHAR(255) NOT NULL,
    genre       VARCHAR(100),
    duration    INT,           -- in minutes
    language    VARCHAR(50),
    release_date DATE,
    created_at  TIMESTAMP DEFAULT NOW()
);

-- 3. Seats table (linked to a movie / show)
CREATE TABLE IF NOT EXISTS seats (
    id          SERIAL PRIMARY KEY,
    movie_id    INT NOT NULL REFERENCES movies(id) ON DELETE CASCADE,
    seat_number VARCHAR(10) NOT NULL,
    is_booked   INT DEFAULT 0,         -- 0 = available, 1 = booked
    booked_by   INT REFERENCES users(id),
    created_at  TIMESTAMP DEFAULT NOW()
);

-- 4. Bookings table (audit / history)
CREATE TABLE IF NOT EXISTS bookings (
    id          SERIAL PRIMARY KEY,
    user_id     INT NOT NULL REFERENCES users(id),
    movie_id    INT NOT NULL REFERENCES movies(id),
    seat_id     INT NOT NULL REFERENCES seats(id),
    booked_at   TIMESTAMP DEFAULT NOW()
);

-- ==========================================
-- Seed Data — Movies
-- ==========================================
INSERT INTO movies (title, genre, duration, language, release_date) VALUES
('Avengers: Endgame',   'Action',    181, 'English', '2019-04-26'),
('The Dark Knight',     'Action',    152, 'English', '2008-07-18'),
('Inception',           'Sci-Fi',    148, 'English', '2010-07-16'),
('3 Idiots',            'Comedy',    170, 'Hindi',   '2009-12-25'),
('RRR',                 'Action',    187, 'Telugu',  '2022-03-25');

-- ==========================================
-- Seed Data — Seats (20 seats per movie)
-- ==========================================
INSERT INTO seats (movie_id, seat_number, is_booked)
SELECT m.id, 'A' || s.n, 0
FROM movies m
CROSS JOIN generate_series(1, 10) AS s(n);

INSERT INTO seats (movie_id, seat_number, is_booked)
SELECT m.id, 'B' || s.n, 0
FROM movies m
CROSS JOIN generate_series(1, 10) AS s(n);
