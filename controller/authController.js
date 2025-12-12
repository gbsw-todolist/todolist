const bcrypt = require('bcrypt');
const user = require('../models/userModel');


exports.register = async (req,res,next) => {
    try {
        const {username,password,passwordCheck} = req.body;

        if(!username || !password || !passwordCheck) return res
        .send("<script>alert('값을 입력해주세요'); history.back()</script>")


        const existing = await user.findByUsername(username);

        if(existing) return res
        .send("<script>alert('이미 가입한 사용자입니다.'); history.back()</script>")


        const hashed = await bcrypt.hash(password,10);

        await user.createUser(username,hashed)

        return res.redirect('/users/login')
    } catch(err) {
        next(err)
    }
}




exports.login = async (req, res, next) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.send("<script>alert('값을 입력해주세요'); history.back()</script>");
        }

        const existing = await user.findByUsername(username);

        if (!existing) {
            return res.send("<script>alert('존재하지 않는 사용자입니다.'); history.back()</script>");
        }

        const comparePw = await bcrypt.compare(password, existing.password);

        if (!comparePw) {
            return res.send("<script>alert('비밀번호가 틀렸습니다.'); history.back()</script>");
        }

        req.session.userId = existing.user_id; 
        req.session.username = existing.username;

        res.send('<script>window.location.href = "/todo/tasks";</script>');

    } catch (err) {
        next(err);
    }
};

exports.logout = async (req,res) => {
    req.session.destroy(function(err) {
        if (err) {
          console.log(err);
        } else {
          res.redirect('/login');
        }

      });
}

    
    
// 프로필..
exports.profile = async (req,res,next) => {
    try{
        const username = req.session.username
    
        const users = await user.findByUsername(username);

        res.render('profile', { users });
    } catch(err) {
        next(err)
    }
}
    
    
    

    
    
    // async function getUserById(userId) {
    //     const sql = 'select * from users'
    //     const [rows] = await pool.query(sql, [userId])
    //     return rows[0]
    // }






// async function getUserById(userId) {
//     const sql = 'select * from users'
//     const [rows] = await pool.query(sql, [userId])
//     return rows[0]
// }