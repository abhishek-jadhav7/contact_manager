const express = require("express");
const errorHandler = require("./middleware/errorHandler")
const dotenv = require("dotenv").config();
const connectDb = require("./config/dbConnection")
connectDb()
const app = express();

const port = process.env.PORT || 5000;

app.use(express.json());
// app.use(errorHandler)
app.use("/api/contacts", require("./routes/contactRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/share",require("./routes/shareRoute"))
// app.use(express.json());
app.use(errorHandler)
app.listen(port, (req, res) => {
  console.log(`server running on port ${port}`);
});

// const express = require("express");
// const dotenv = require("dotenv").config();
// const connectDb = require("./config/dbConnection");
// const errorHandler = require("./middleware/errorHandler");

// connectDb();
// const app = express();

// app.use(express.json());

// app.use("/api/contacts", require("./routes/contactRoutes"));
// app.use("/api/users", require("./routes/userRoutes"));
// app.use("/api/share", require("./routes/shareRoute"));

// app.use(errorHandler);

// const port = process.env.PORT || 5000;
// app.listen(port, () => console.log(`Server running on port ${port}`));

