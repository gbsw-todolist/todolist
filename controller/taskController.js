const taskModel = require('../models/taskModel');



exports.createTask = async (req, res, next) => {
    try {
        const { title, description, priority, dueDate } = req.body;
        const userId = req.session.userId;

        if (!title || !priority || !dueDate) 
            return res.status(400).send('<script>alert("빈 칸을 채워주세요"); history.back();</script>');

        const taskId = await taskModel.createTask(title, description, priority, dueDate, userId, 1);


        return res.redirect('/todo/tasks');
    } catch(err) {
        next(err);
    }
};




exports.getMyTasks = async (req, res, next) => {
    try {
        const userId = req.session.userId;

        if (!userId) {
            return res.redirect('/login'); // 로그인 안 돼 있으면 로그인 페이지로
        }

        const tasks = await taskModel.getTasksByUser(userId);

        res.render('addTask', { tasks, username: req.session.username });
    } catch (err) {
        next(err);
    }
};



exports.completedTask = async (req, res, next) => {
    try {
        const { is_completed } = req.body;
        const { taskId } = req.params;

        const result = await taskModel.completedTask(taskId, is_completed);

        res.json({
            success: true,
            message: "할 일을 성공적으로 마쳤습니다.",
            affectedRows: result
        });
    } catch(err) {
        next(err);
    }
}

exports.updateTask = async (req, res, next) => {
    try {
        const { title, description, priority, dueDate } = req.body;
        const { taskId } = req.params;

        if (!title || !description || !priority)
            return res.status(400).json({ message: "값을 모두 입력해주세요" });

        const result = await taskModel.updateTask(title, description, priority, dueDate, taskId);

        res.json({
            success: true,
            message: "할 일 수정 완료",
            affectedRows: result
        });
    } catch(err) {
        next(err)
    }
}

exports.deleteTask = async (req, res, next) => {
    try {
        const { taskId } = req.params;
        const currentUserId = req.session.userId;

        const check = await checkAuthorization(taskId, currentUserId, res);
        if (check !== true) return;

        const result = await taskModel.deleteTask(taskId);

        res.json({
            success: true,
            message: "작업이 성공적으로 삭제되었습니다.",
            affectedRows: result
        });
    } catch (err) {
        next(err);
    }
}

