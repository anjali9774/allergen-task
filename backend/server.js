import express from "express";
import multer from "multer";
import XLSX from "xlsx";
import cors from "cors";
import axios from "axios";

const app = express();
const upload = multer();

app.use(cors());
app.use(express.json());

app.post("/upload", upload.single("file"), (req, res) => {
  // 1️⃣ Validate file presence
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "No file uploaded"
    });
  }

  // 2️⃣ Validate file type
  if (!req.file.originalname.endsWith(".xlsx")) {
    return res.status(400).json({
      success: false,
      message: "Invalid file format. Only .xlsx files are allowed"
    });
  }

  let workbook;
  try {
    workbook = XLSX.read(req.file.buffer);
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: "Unable to read Excel file"
    });
  }

  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const rawData = XLSX.utils.sheet_to_json(sheet);

  // 3️⃣ Validate empty Excel
  if (!rawData.length) {
    return res.status(400).json({
      success: false,
      message: "Excel file is empty"
    });
  }

  // 4️⃣ Validate required columns
  const requiredColumns = ["product", "ingredients"];
  const actualColumns = Object.keys(rawData[0]).map(col =>
    col.toLowerCase().trim()
  );

  const missingColumns = requiredColumns.filter(
    col => !actualColumns.includes(col)
  );

  if (missingColumns.length) {
    return res.status(400).json({
      success: false,
      message: `Missing required columns: ${missingColumns.join(", ")}`
    });
  }

  // 5️⃣ Group & validate rows
  const recipeMap = {};

  for (let i = 0; i < rawData.length; i++) {
    const row = rawData[i];

    const recipeName = row.Product?.trim();
    const ingredient = row.Ingredients?.trim();

    if (!recipeName || !ingredient) {
      return res.status(400).json({
        success: false,
        message: `Invalid data at row ${i + 2}. Recipe name and ingredient are required.`
      });
    }

    if (!recipeMap[recipeName]) {
      recipeMap[recipeName] = {
        recipeName,
        ingredients: []
      };
    }

    recipeMap[recipeName].ingredients.push(ingredient);
  }

  // ✅ Validation passed
  res.json({
    success: true,
    data: Object.values(recipeMap)
  });
});





app.post("/allergens", async (req, res) => {
  try {
    const response = await axios.post(
      "https://task.cover360.co.in/api/allergens",
      req.body
    );
    res.json(response.data);
  } catch {
    res.json({ success: false });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
