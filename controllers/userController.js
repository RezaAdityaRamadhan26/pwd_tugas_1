import connection from "../database.js";

export const showUser = async (req, res) => {
    const [users] = await connection.query(
        `SELECT * FROM users`
    )
    res.status(200).json({
        ok: true,
        data: users,
        message: "berhasil menampilkan table"
    })
}

export const createUser = async (req, res) => {
    try {
        const { name, age, email, password } = req.body;
        const [result] = await connection.query(
          "INSERT INTO users (name, age, email, password) VALUES (?, ?, ?, ?)",
          [name, age, email, password],
        );

        res.status(200).json({
          ok: true,
          data: result,
          message: "berhasil menambahkan user",
        });
    } catch (error) {
        res.status(500).json({
            ok: false,
            error: error.message
        })
    }    
}

export const updateUser = async (req, res) => {
    try {
        const id = req.params;
        const { name, age, email, password } = req.body;
        const [result] = await connection.query(
          "INSERT INTO users (name, age, email, password) VALUES (?, ?, ?, ?)",
          [name, age, email, password],
        );
        res.status(200).json({
            ok: true,
            data: result,
            message: "berhasil mengubah data diri"
        })
    } catch (error) {
        res.status(400).json({
            ok: false,
            error: error.message
        })
    }
}

export const deleteUser = async (req, res) => {
    try {
            const { id } = req.params;
            const [result] = await connection.query(
              "DELETE FROM users WHERE id = ?", [id]
            );
            
            res.status(200).json({
                ok: true,
                data: result,
                message: `user dengan id ${id} berhasil dihapus`
            })

            if (result.affectedRows === 0) {
                return res.status(400).json ({
                    ok: false,
                    message: `user dengan id ${id} tidak ada`
                })
            }

    } catch (error) {
        res.status(400).json({
            ok: false,
            error: error.message
        })
    }
}