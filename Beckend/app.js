if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config();
}

const express = require('express');
const app = express()
const port = 3000
const AuthController = require('./controllers/authController')
const AttendanceController = require('./controllers/attendanceController')
const HrdController = require('./controllers/hrdController')
const Authentication = require('./middlewares/authentication')
const Authorization = require('./middlewares/authorization')
const errorHandler = require('./middlewares/errorHandler')
const cors = require('cors');

app.use(cors());

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.post('/register', AuthController.Register)
app.post('/login', AuthController.Login)
app.get('/my-profile', Authentication, AuthController.getProfile)

app.post('/attendance/clock-in', Authentication, Authorization('karyawan'), AttendanceController.clockIn)
app.patch('/attendance/clock-out', Authentication, Authorization('karyawan'), AttendanceController.clockOut);

app.get('/attendance/today', Authentication, Authorization('karyawan'), AttendanceController.getTodayAttendance);
app.get('/attendance/:id', Authentication, Authorization('karyawan'), AttendanceController.getAttendanceByUser);

app.get('/hrd/attendances', Authentication, Authorization('hrd'), HrdController.getAllAttendance);
app.get('/hrd/dashboard-stats', Authentication, Authorization('hrd'), HrdController.getDashboardStats);
app.get('/hrd/attendances/:id', Authentication, Authorization('hrd'), HrdController.getAttendanceById);
app.get('/hrd/employees', Authentication, Authorization('hrd'), HrdController.getEmployees);
app.delete('/hrd/employees/:id', Authentication, Authorization('hrd'), HrdController.deleteEmployee);

app.use(errorHandler);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})