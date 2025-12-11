const express = require("express");
const session = require('express-session')
const path = require('path')

require('dotenv').config();

const userRoutes = require('./routes/auth');
const taskRoutes = require('./routes/task')

const PORT = process.env.PORT || 3000;
const app = express();

app.set("view engine", "ejs");

app.set("views", path.join(__dirname, "views"));


app.use(express.static(path.join(__dirname, "public")));



app.use(express.urlencoded({ extended: true })); 
app.use(express.json());




  app.use(
    session({
      secret: 'session-secret', //변경 예정
      resave: false,
      saveUninitialized: true,
      cookie: {
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 24 // 1일
      }
    })
  );
  


app.use('/users', userRoutes)
app.use('/todo', taskRoutes)





// 404 처리
app.use((req, res) => {
    res.status(404).json({ message: '페이지를 찾을 수 없습니다.' });
  });


// 에러 처ㅣ
app.use((err,req,res,next) => {
    console.error(err)
    res.status(500).send('서버에러')
})


app.listen(PORT, () => {
    console.log(`회원가입 : http://localhost:${PORT}/users/register`);
    console.log(`로그인 : http://localhost:${PORT}/users/login`);
    console.log(`할 일 추가 : http://localhost:${PORT}/todo/tasks`);


})