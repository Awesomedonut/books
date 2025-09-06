const Database = require('better-sqlite3');
const path = require('path');

class BookDatabase {
  constructor() {
    const dbPath = path.join(__dirname, 'books.db');
    this.db = new Database(dbPath);
    this.initializeDatabase();
  }

  initializeDatabase() {
    const createTable = `
      CREATE TABLE IF NOT EXISTS books (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        author TEXT NOT NULL,
        start_date TEXT,
        end_date TEXT,
        status TEXT CHECK(status IN ('to_read', 'reading', 'read', 'on_hold', 'dnf')) NOT NULL DEFAULT 'to_read',
        dnf_percentage INTEGER CHECK(dnf_percentage >= 0 AND dnf_percentage <= 100),
        laconic_thoughts TEXT,
        overall_thoughts TEXT,
        recommended_to TEXT,
        recommended_for TEXT,
        how_it_changed_me TEXT,
        key_insights TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `;
    this.db.exec(createTable);
  }

  addBook(book) {
    const insert = this.db.prepare(`
      INSERT INTO books (
        title, author, start_date, end_date, status, dnf_percentage,
        laconic_thoughts, overall_thoughts, recommended_to, recommended_for,
        how_it_changed_me, key_insights
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    
    return insert.run(
      book.title, book.author, book.start_date, book.end_date, book.status,
      book.dnf_percentage, book.laconic_thoughts, book.overall_thoughts,
      book.recommended_to, book.recommended_for, book.how_it_changed_me,
      book.key_insights
    );
  }

  getAllBooks() {
    const select = this.db.prepare('SELECT * FROM books ORDER BY updated_at DESC');
    return select.all();
  }

  getBookById(id) {
    const select = this.db.prepare('SELECT * FROM books WHERE id = ?');
    return select.get(id);
  }

  updateBook(id, book) {
    const update = this.db.prepare(`
      UPDATE books SET
        title = ?, author = ?, start_date = ?, end_date = ?, status = ?,
        dnf_percentage = ?, laconic_thoughts = ?, overall_thoughts = ?,
        recommended_to = ?, recommended_for = ?, how_it_changed_me = ?,
        key_insights = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `);
    
    return update.run(
      book.title, book.author, book.start_date, book.end_date, book.status,
      book.dnf_percentage, book.laconic_thoughts, book.overall_thoughts,
      book.recommended_to, book.recommended_for, book.how_it_changed_me,
      book.key_insights, id
    );
  }

  deleteBook(id) {
    const deleteStmt = this.db.prepare('DELETE FROM books WHERE id = ?');
    return deleteStmt.run(id);
  }

  close() {
    this.db.close();
  }
}

module.exports = BookDatabase;