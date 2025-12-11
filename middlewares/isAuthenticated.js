module.exports = (req, res, next) => {
    if (!req.session.userId) {
        return res.send('<script>alert("로그인이 필요합니다."); window.location.href = "/users/login";</script>');
    }
    next();
};
