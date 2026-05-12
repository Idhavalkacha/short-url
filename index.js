const express = require('express');
const app = express();
const path = require('path');
const port = 3000;
const urlRoute = require('./routes/url');
const staticRouter = require('./views/staticRouter');
const userRoute = require('./routes/user');
const connectDB = require('./connection'); 
const cookieParser = require('cookie-parser');
const {checkAuthroization, restrictToAuthenticated} = require('./middleware/auth');

connectDB('mongodb://127.0.0.1:27017/short-url');

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(checkAuthroization); // Apply authentication middleware globally, can be adjusted as needed

app.use('/url', restrictToAuthenticated(['user', 'admin']), urlRoute);
app.use('/', staticRouter);
app.use('/user', userRoute);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
