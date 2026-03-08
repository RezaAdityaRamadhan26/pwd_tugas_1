import connection from '../database.js'

export const getTask = async (req, res) =>  {
    const[tasks] = await connection.query(
        "SELECT * FROM tasks"
    )

    res.json({
        ok: true,
        message: "berhasil menampilkan data table",
        data: tasks
    })
} 

export const createTask = async (req, res) => {
    try {
            const { title, category, description, user_id } = req.body;
            const [result] = await connection.query(
              "INSERT INTO tasks (title, category, description, user_id) VALUES (?, ?, ?, ?)",
              [title, category, description, user_id],
            );

            res.status(200).json ({
                ok: true,
                data: { id: title.insertid, title, user_id},
                message: "brehasil menambahkan task"
            })
    } catch (error) {
        res.status(400).json({
            ok: false,
            error: error.message    ,
            message: "gagal nambahin task"
        })
    }
}

export const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, category, description, user_id } = req.body;

        const [result] = await connection.query(
          "UPDATE tasks SET title = ?, category = ?, description = ?, user_id = ? WHERE id = ?",
          [title, category, description, user_id, id],
        );

        if (result.affectedRows === 0) {
            res.status(400).json({
                ok: false,
                message: `task dengan ${id} tidak ditemukan`
            })
        }

        res.status(200).json({
            ok: true,
            data: result,
            message: "berhasil mengubah task"
        })
    } catch (error) {
        res.status(500).json({
            ok: false,
            message: "gagal mengubah task"
        })
    }
}

export const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        const [result] = await connection.query(
          "DELETE FROM tasks WHERE id = ?",
          [id], 
        );

        if (result.affectedRows === 0) {
            return res.status(400).json({
                ok: false,
                message: `task dengan id ${id} tidak ditemukan`
            })
        }
        
        res.status(200).json({
            ok: true,
            data: result,
            message: "berhasil menghapus task"
        })
     } catch (error) {
        res.status(400).json({
            ok: false,
            error: error.message    ,
            message: "gagal menghapus task"
        })
    }
}