const pool = require('../config/db')

// CREATE TABLE tasks (
//     task_id INT AUTO_INCREMENT PRIMARY KEY,
//     title VARCHAR(255) NOT NULL,
//     description TEXT NULL,

//     due_date DATE NULL,
//     is_completed BOOLEAN NOT NULL DEFAULT FALSE,
//     priority TINYINT DEFAULT 4,

//     created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

//     user_id INT NOT NULL,
//     CONSTRAINT fk_task_user
//         FOREIGN KEY (user_id) REFERENCES users(user_id)
//         ON DELETE CASCADE
//         ON UPDATE CASCADE,

//     project_id INT NOT NULL,
//     CONSTRAINT fk_task_project
//         FOREIGN KEY (project_id) REFERENCES projects(project_id)
//         ON DELETE CASCADE
//         ON UPDATE CASCADE
// );

async function createTask(title, description, priority, dueDate, userId, projectId = 1) {
    const sql = `
    INSERT INTO tasks (title, description, priority, due_date, user_id, project_id)
    VALUES (?, ?, ?, ?, ?, NULL)
`;
    const [result] = await pool.query(sql, [
        title,
        description,
        priority,
        dueDate,
        userId,
        projectId
    ]);

    return result.insertId;
}


async function getTasksByUser(userId) {
    const sql = `
        SELECT task_id, title, description, due_date, is_completed, priority, created_at
        FROM tasks
        WHERE user_id = ?
        ORDER BY created_at DESC
    `;
    const [rows] = await pool.query(sql, [userId]);
    return rows;
}


async function getTaskById(taskId) {
    const sql = "SELECT * FROM tasks WHERE task_id = ?";
    const [rows] = await pool.query(sql, [taskId]);
    return rows[0];
}



async function updateTask(title, description, priority, dueDate, taskId) {
    const sql = 'UPDATE tasks SET title = ?, description = ?, priority = ?, due_date = ? WHERE task_id = ?';
    const [result] = await pool.query(sql, [title, description, priority, dueDate, taskId]);
    return result.affectedRows;
}

async function completedTask(taskId, isCompleted) {
    const sql = "UPDATE tasks SET is_completed = ? WHERE task_id = ?";
    const [result] = await pool.query(sql, [isCompleted ? 1 : 0, taskId]);
    return result.affectedRows;
}

async function deleteTask(taskId) {
    const sql = 'DELETE FROM tasks WHERE task_id = ?';
    const [result] = await pool.query(sql, [taskId]);
    return result.affectedRows;
}



module.exports = { createTask, updateTask, completedTask, deleteTask, getTasksByUser,getTaskById};
