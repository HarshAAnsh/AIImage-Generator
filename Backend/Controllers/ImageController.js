const axios = require("axios");
const db = require("../database/database");

/*
|--------------------------------------------------------------------------
| Generate Image
|--------------------------------------------------------------------------
*/
exports.generateImage = async (req, res) => {

    const { prompt } = req.body;

    if (!prompt) {
        return res.status(400).json({
            success: false,
            message: "Prompt is required"
        });
    }

    try {

        // Call Python AI Service
        const aiResponse = await axios.post(
            "http://localhost:8000/generate",
            {
                prompt
            }
        );

        const imagePath = aiResponse.data.imageUrl;

        // Save history in SQLite
        db.run(
            `
            INSERT INTO images
            (
                prompt,
                image_path
            )
            VALUES (?, ?)
            `,
            [prompt, imagePath],
            function (err) {

                if (err) {
                    return res.status(500).json({
                        success: false,
                        error: err.message
                    });
                }

                res.json({
                    success: true,
                    id: this.lastID,
                    imageUrl: imagePath
                });

            }
        );

    }
    catch (error) {

        console.error("Generate Error:", error.message);

        res.status(500).json({
            success: false,
            error: error.message
        });

    }

};

/*
|--------------------------------------------------------------------------
| Get History
|--------------------------------------------------------------------------
*/
exports.getHistory = (req, res) => {

    db.all(
        `
        SELECT *
        FROM images
        ORDER BY created_at DESC
        `,
        [],
        (err, rows) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    error: err.message
                });
            }

            res.json(rows);

        }
    );

};

/*
|--------------------------------------------------------------------------
| Delete Image
|--------------------------------------------------------------------------
*/
const fs = require("fs");
const path = require("path");

exports.deleteImage = (req, res) => {

    const { id } = req.params;

    db.get(
        "SELECT * FROM images WHERE id = ?",
        [id],
        (err, row) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    error: err.message
                });
            }

            if (!row) {
                return res.status(404).json({
                    success: false,
                    message: "Image not found"
                });
            }

            try {

                const imageName =
                    row.image_path.split("/generated/")[1];

                const imagePath = path.join(
                    __dirname,
                    "../../ai-service/generated",
                    imageName
                );

                if (fs.existsSync(imagePath)) {
                    fs.unlinkSync(imagePath);
                }

            } catch (e) {
                console.log("File delete warning:", e.message);
            }

            db.run(
                "DELETE FROM images WHERE id = ?",
                [id],
                function (err) {

                    if (err) {
                        return res.status(500).json({
                            success: false,
                            error: err.message
                        });
                    }

                    res.json({
                        success: true,
                        deleted: this.changes
                    });

                }
            );

        }
    );

};