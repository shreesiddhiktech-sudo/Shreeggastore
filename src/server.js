
import app from "./app.js";
import db from "./models/index.js";
import dotenv from "dotenv";
dotenv.config();
const DB_PORT = process.env.DB_PORT || 5000;
const PORT = process.env.PORT || 8099;


db.sequelize.authenticate()
  .then(() => console.log("MySQL authenticated"))
  .catch(err => console.error("DB error:", err));


db.sequelize.sync().then(() => {
  console.log("Database connected");
  app.listen(DB_PORT, () => {
    console.log(`Server running on DB_PORT ${DB_PORT}`);
  });
});
db.sequelize.sync().then(() => {
  console.log("Database connected");

  // ✅ MUST use 0.0.0.0 in Docker
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
});
