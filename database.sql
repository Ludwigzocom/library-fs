DROP TABLE IF EXISTS books;
DROP TABLE IF EXISTS genres;
DROP TABLE IF EXISTS authors;

CREATE TABLE authors (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name VARCHAR(100) NOT NULL
);

CREATE TABLE genres (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE books (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  author_id INTEGER NOT NULL REFERENCES authors (id),
  genre_id INTEGER NOT NULL REFERENCES genres (id),
  title VARCHAR(200) NOT NULL,
  pages INTEGER NOT NULL CHECK (pages > 0)
);

INSERT INTO authors (name) VALUES
  ('Astrid Lindgren'),
  ('Selma Lagerlöf'),
  ('Fredrik Backman'),
  ('Kerstin Ekman'),
  ('Tove Jansson');

INSERT INTO genres (name) VALUES
  ('Barnbok'),
  ('Roman'),
  ('Klassiker'),
  ('Fantasy'),
  ('Deckare');

INSERT INTO books (author_id, genre_id, title, pages) VALUES
  (1, 1, 'Pippi Långstrump', 160),
  (1, 4, 'Bröderna Lejonhjärta', 240),
  (2, 3, 'Gösta Berlings saga', 480),
  (3, 2, 'En man som heter Ove', 380),
  (4, 5, 'Händelser vid vatten', 520),
  (5, 4, 'Trollkarlens hatt', 170);
