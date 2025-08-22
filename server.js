// server.js
const jsonServer = require("json-server");
const low = require("lowdb");
const FileSync = require("lowdb/adapters/FileSync");
const path = require("path");

// db.json 파일을 사용하여 lowdb 어댑터를 설정합니다.
const adapter = new FileSync(path.join(__dirname, "db.json"));
const db = low(adapter);

// json-server 인스턴스 생성
const server = jsonServer.create();
const router = jsonServer.router(db);
const middlewares = jsonServer.defaults();

// 미들웨어 사용 설정
server.use(middlewares);
server.use(jsonServer.bodyParser);

// 라우터 설정
server.use(router);

// 서버 시작
const PORT = 8080;
server.listen(PORT, () => {
  console.log(`JSON Server is running on http://localhost:${PORT}`);
});
