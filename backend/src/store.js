// In-memory store — swap with a DB (Mongo/Postgres) without changing routes
const users = new Map();   // id -> user
const tasks = new Map();   // id -> task

module.exports = { users, tasks };
