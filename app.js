function deleteUser(db, id) {
  return db.query("DELETE FROM users WHERE id = " + id);
}
