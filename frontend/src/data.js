export const SYLLABUS = [
  {
    id: 'u1', badge: 'blue', title: 'UNIT I — Getting Started with Node.js + Data I/O',
    topics: [
      { id: 't1', name: 'What is Node.js — architecture, use cases, non-blocking I/O', tags: ['interview', 'placement'] },
      { id: 't2', name: 'Installing Node.js and understanding REPL', tags: ['practical'] },
      { id: 't3', name: 'npm — init, install, uninstall, package.json, scripts', tags: ['practical', 'interview'] },
      { id: 't4', name: 'Core modules (fs, path, os, http, events)', tags: ['interview', 'practical'] },
      { id: 't5', name: 'Local modules — require(), module.exports', tags: ['interview'] },
      { id: 't6', name: 'Third-party modules — npm registry, node_modules', tags: ['practical'] },
      { id: 't7', name: 'EventEmitter — on(), emit(), once(), removeListener()', tags: ['interview', 'practical'] },
      { id: 't8', name: 'Callbacks — callback hell, error-first convention', tags: ['interview'] },
      { id: 't9', name: 'fs module — sync vs async file read/write/delete', tags: ['practical', 'interview'] },
      { id: 't10', name: 'Working with JSON — parse, stringify, reading JSON files', tags: ['interview'] },
      { id: 't11', name: 'Streams — readable, writable, duplex, transform, pipe()', tags: ['interview', 'practical'] },
      { id: 't12', name: 'Zlib — compress and decompress with createGzip', tags: ['practical'] },
      { id: 't13', name: 'Promises — chaining, .then(), .catch(), Promise.all()', tags: ['interview'] },
      { id: 't14', name: 'async/await — try/catch, error handling pattern', tags: ['interview', 'placement'] },
    ]
  },
  {
    id: 'u2', badge: 'green', title: 'UNIT II — HTTP Services + Express.js',
    topics: [
      { id: 't15', name: 'http module — createServer, req.url, res.write, res.end', tags: ['practical', 'interview'] },
      { id: 't16', name: 'Request object — method, url, headers, body', tags: ['interview'] },
      { id: 't17', name: 'Response object — setHeader, statusCode, write, end', tags: ['interview'] },
      { id: 't18', name: 'Basic routing with http module', tags: ['practical'] },
      { id: 't19', name: 'Response headers and status codes (200, 201, 400, 404, 500)', tags: ['interview', 'placement'] },
      { id: 't20', name: 'Introducing Express — why use it over raw http', tags: ['interview'] },
      { id: 't21', name: 'Installing Express, basic app setup', tags: ['practical'] },
      { id: 't22', name: 'GET and POST routes — route params, query strings', tags: ['interview', 'practical', 'placement'] },
      { id: 't23', name: 'body-parser — urlencoded and JSON body parsing', tags: ['practical', 'interview'] },
      { id: 't24', name: 'express.Router — modular routing, separate route files', tags: ['interview', 'placement'] },
      { id: 't25', name: 'express-validator — check(), validationResult(), sanitize', tags: ['practical', 'interview'] },
    ]
  },
  {
    id: 'u3', badge: 'red', title: 'UNIT III — Sockets + Middleware',
    topics: [
      { id: 't26', name: 'Network sockets — TCP/UDP basics, WebSockets vs HTTP', tags: ['interview'] },
      { id: 't27', name: 'WebSocket server — ws package, onmessage, onclose', tags: ['practical', 'interview'] },
      { id: 't28', name: 'Socket.IO — emit, on, broadcast, rooms, namespaces', tags: ['practical', 'interview', 'placement'] },
      { id: 't29', name: 'Chat server with Socket.IO — join room, message event', tags: ['practical'] },
      { id: 't30', name: 'Middleware concept — next(), order of execution', tags: ['interview', 'placement'] },
      { id: 't31', name: 'Custom middleware — logging, auth guard, request timer', tags: ['interview', 'practical'] },
      { id: 't32', name: 'cookie-parser — parse cookies from request headers', tags: ['practical'] },
      { id: 't33', name: 'cookie-session vs express-session — differences, use cases', tags: ['interview'] },
      { id: 't34', name: 'express-session — session store, secret, cookie options', tags: ['practical', 'interview'] },
      { id: 't35', name: 'app.use() — global middleware mount', tags: ['interview'] },
      { id: 't36', name: 'app.all() — handle all HTTP methods on a route', tags: ['interview'] },
    ]
  },
  {
    id: 'u4', badge: 'purple', title: 'UNIT IV — MongoDB + Mongoose',
    topics: [
      { id: 't37', name: 'MongoDB intro — document-oriented, BSON, collections', tags: ['interview', 'placement'] },
      { id: 't38', name: 'Installation — mongod, mongo shell, Compass GUI', tags: ['practical'] },
      { id: 't39', name: 'Terminology — database, collection, document, field, _id', tags: ['interview'] },
      { id: 't40', name: 'Shell commands — show dbs, use, db.createCollection()', tags: ['practical'] },
      { id: 't41', name: 'CRUD in shell — insertOne, find, updateOne, deleteOne', tags: ['practical', 'interview'] },
      { id: 't42', name: 'Query operators — $eq, $gt, $in, $and, $or', tags: ['interview', 'placement'] },
      { id: 't43', name: 'Connect MongoDB with Node.js — mongodb npm package', tags: ['practical'] },
      { id: 't44', name: 'CRUD operations with Node.js driver', tags: ['practical', 'interview'] },
      { id: 't45', name: 'Mongoose — Schema definition, types, validators', tags: ['interview', 'placement'] },
      { id: 't46', name: 'Mongoose Models — Model(), save(), find(), findById()', tags: ['practical', 'interview'] },
      { id: 't47', name: 'Mongoose CRUD — create, read, update, findByIdAndUpdate, delete', tags: ['practical', 'interview'] },
    ]
  },
  {
    id: 'u5', badge: 'teal', title: 'UNIT V — PostgreSQL',
    topics: [
      { id: 't48', name: 'PostgreSQL intro — relational DB, when to choose over MongoDB', tags: ['interview', 'placement'] },
      { id: 't49', name: 'Installation — psql shell, pgAdmin GUI', tags: ['practical'] },
      { id: 't50', name: 'Basic SQL — CREATE TABLE, data types, constraints', tags: ['interview', 'practical'] },
      { id: 't51', name: 'CRUD — INSERT, SELECT, UPDATE, DELETE with WHERE', tags: ['interview', 'practical', 'placement'] },
      { id: 't52', name: 'JOINs — INNER JOIN, LEFT JOIN', tags: ['interview', 'placement'] },
      { id: 't53', name: 'Connecting PostgreSQL with Node.js — pg package, pool', tags: ['practical', 'interview'] },
    ]
  },
  {
    id: 'u6', badge: 'amber', title: 'UNIT VI — Testing + Deployment',
    topics: [
      { id: 't54', name: 'Testing REST API — Postman collections, Thunder Client', tags: ['practical', 'placement'] },
      { id: 't55', name: 'Writing test cases — 200/400/404 scenarios', tags: ['interview'] },
      { id: 't56', name: 'Deployment with GitHub — git init, remote, push, README', tags: ['practical', 'placement'] },
      { id: 't57', name: 'Third-party rendering — render.com, Railway, Vercel', tags: ['practical', 'placement'] },
      { id: 't58', name: 'Environment variables in production — .env, process.env', tags: ['interview', 'placement'] },
    ]
  }
];

export const PRACTICALS = [
  { id: 'p1', text: 'Install Node.js, manage packages using npm init and npm install' },
  { id: 'p2', text: 'EventEmitter — custom event, emit, on listener, callback pattern' },
  { id: 'p3', text: 'fs module — readFile, writeFile, appendFile, unlink, mkdir' },
  { id: 'p4', text: 'Stream data between files — pipe(), readable, writable streams' },
  { id: 'p5', text: 'Zlib — compress with createGzip, decompress with createGunzip' },
  { id: 'p6', text: 'Basic HTTP server — createServer, routing by req.url, status codes' },
  { id: 'p7', text: 'Express GET and POST routes — body-parser for JSON, URL-encoded' },
  { id: 'p8', text: 'express-validator — validate and sanitize input fields' },
  { id: 'p9', text: 'Socket.IO server — emit, on, broadcast to room' },
  { id: 'p10', text: 'Chat app — rooms, join/leave events, broadcasting messages' },
  { id: 'p11', text: 'Custom middleware + express-session + cookie-parser' },
  { id: 'p12', text: 'MongoDB CRUD — insertOne, find, updateOne, deleteOne from Node.js' },
  { id: 'p13', text: 'Mongoose — define Schema, Model, perform all CRUD ops' },
  { id: 'p14', text: 'PostgreSQL — psql shell, CREATE TABLE, INSERT, SELECT, UPDATE, DELETE' },
  { id: 'p15', text: 'REST API testing with Postman or Thunder Client' },
  { id: 'p16', text: 'Deploy app to GitHub — push, README, render.com or Railway' },
];

export const INTERVIEW_CARDS = [
  {
    title: 'Node.js Deep Dives', badge: 'must know',
    points: [
      'Event loop phases: timers, I/O callbacks, idle, poll, check, close',
      'Single-threaded non-blocking I/O model',
      'process.nextTick() vs setImmediate() vs setTimeout()',
      'Cluster module — fork workers for multiple CPU cores',
      'Memory leaks — detection with --inspect',
      'Buffer vs Stream — when to use each',
    ]
  },
  {
    title: 'Express.js Interview Topics', badge: 'must know',
    points: [
      'Middleware execution order — why order of app.use() matters',
      'Error-handling middleware — 4-argument signature',
      'CORS — cors package setup',
      'Rate limiting — express-rate-limit',
      'Helmet.js — securing HTTP headers',
      'JWT authentication — sign, verify, protect routes',
    ]
  },
  {
    title: 'REST API Design', badge: 'placement',
    points: [
      'HTTP methods semantics — GET, POST, PUT, PATCH, DELETE',
      'Status codes — 200, 201, 400, 401, 403, 404, 422, 500',
      'Idempotency — GET/PUT/DELETE vs POST',
      'Versioning — /v1/, /v2/ strategy',
      'Pagination — limit/offset vs cursor-based',
      'Swagger/OpenAPI basics',
    ]
  },
  {
    title: 'MongoDB / Mongoose Advanced', badge: 'must know',
    points: [
      'Indexing — compound indexes',
      'Aggregation pipeline — $match, $group, $project, $lookup',
      'Schema validation — required, default, enum, min/max',
      'Population — .populate() performance cost',
      'Transactions — sessions in Mongoose',
    ]
  },
  {
    title: 'PostgreSQL for Interviews', badge: 'must know',
    points: [
      'Joins — INNER, LEFT, RIGHT, FULL OUTER',
      'Indexes — B-tree, EXPLAIN ANALYZE',
      'Normalization — 1NF, 2NF, 3NF',
      'ACID properties and transactions',
      'Parameterized queries to prevent SQL injection',
      'PostgreSQL vs MongoDB comparison',
    ]
  },
  {
    title: 'WebSockets / Socket.IO', badge: 'placement',
    points: [
      'HTTP polling vs long polling vs WebSocket',
      'Socket.IO rooms and namespaces',
      'Scaling with Redis adapter',
      'Handling disconnections gracefully',
    ]
  },
  {
    title: 'Security Essentials', badge: 'placement',
    points: [
      'SQL injection — parameterized queries',
      'XSS — types and prevention',
      'CSRF — token-based protection',
      'bcrypt — hashing, salt rounds',
      'HTTPS and TLS basics',
      'Never hardcode secrets',
    ]
  },
  {
    title: 'Tools and DevOps Basics', badge: 'bonus',
    points: [
      'Git — branching, merge vs rebase, PR workflow',
      'Docker basics — Dockerfile, docker-compose',
      'CI/CD — GitHub Actions overview',
      'PM2 — Node.js process manager',
      'dotenv — .env file management',
    ]
  }
];
