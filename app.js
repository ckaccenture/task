function getUser(db, id) {
  var query = "SELECT * FROM users WHERE id = " + id;
  return db.query(query);
}
