import pool from '../config/db.js';

/**
 * Contact Message Model
 * Handles database operations using safe parameterized queries.
 */
export const ContactModel = {
  /**
   * Insert a new contact message
   * @param {Object} data - { fullName, email, subject, message }
   * @returns {Promise<Object>} Inserted record info
   */
  async create({ fullName, email, subject, message }) {
    const query = `
      INSERT INTO contact_messages (full_name, email, subject, message, created_at)
      VALUES (?, ?, ?, ?, NOW())
    `;
    const params = [fullName, email, subject, message];

    const [result] = await pool.execute(query, params);
    return {
      id: result.insertId,
      fullName,
      email,
      subject,
      message,
      createdAt: new Date().toISOString()
    };
  },

  /**
   * Retrieve all contact messages (ordered by creation date desc)
   * @param {number} limit
   * @returns {Promise<Array>}
   */
  async findAll(limit = 50) {
    const query = `
      SELECT id, full_name, email, subject, message, created_at
      FROM contact_messages
      ORDER BY created_at DESC
      LIMIT ?
    `;
    // Ensure limit is numeric
    const [rows] = await pool.query(query, [Number(limit)]);
    return rows;
  },

  /**
   * Find a contact message by ID
   * @param {number} id
   * @returns {Promise<Object|null>}
   */
  async findById(id) {
    const query = `
      SELECT id, full_name, email, subject, message, created_at
      FROM contact_messages
      WHERE id = ?
    `;
    const [rows] = await pool.execute(query, [Number(id)]);
    return rows.length > 0 ? rows[0] : null;
  }
};
