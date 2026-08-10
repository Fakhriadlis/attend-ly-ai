if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config();
}

const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const app = express()
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*', // Sesuaikan dengan URL frontend React kamu
    methods: ['GET', 'POST', 'PATCH', 'DELETE']
  }
});
const port = process.env.PORT || 3000
app.use((req, res, next) => {
  req.io = io;
  next();
});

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

io.on('connection', (socket) => {
  console.log('⚡ User connected via Socket.io:', socket.id);

  socket.on('join_room', (userId) => {
    socket.join(`user_${userId}`);
    console.log(`User ${userId} joined room: user_${userId}`);
  });

  socket.on('disconnect', () => {
    console.log('🔥 User disconnected');
  });
});

app.post('/register', AuthController.Register)
app.post('/login', AuthController.Login)
app.post('/forgot-password', AuthController.resetPasswordDirect);

app.get('/my-profile', Authentication, AuthController.getProfile)

app.post('/attendance/clock-in', Authentication, Authorization('karyawan'), AttendanceController.clockIn)
app.patch('/attendance/clock-out', Authentication, Authorization('karyawan'), AttendanceController.clockOut);

app.get('/attendance/today', Authentication, Authorization('karyawan'), AttendanceController.getTodayAttendance);

app.post('/attendance/permit', Authentication, Authorization('karyawan'), AttendanceController.createPermit);


app.get('/attendance/history', Authentication, Authorization('karyawan'), AttendanceController.getAttendanceByUser);

app.get('/attendance/:id', Authentication, Authorization('karyawan'), AttendanceController.getAttendanceByUser);

app.get('/hrd/attendances', Authentication, Authorization('hrd'), HrdController.getAllAttendance);
app.get('/hrd/dashboard-stats', Authentication, Authorization('hrd'), HrdController.getDashboardStats);
app.get('/hrd/today-monitoring', Authentication, Authorization('hrd'), HrdController.getTodayMonitoring);
app.get('/hrd/employees', Authentication, Authorization('hrd'), HrdController.getEmployees);

app.get('/hrd/permits', Authentication, Authorization('hrd'), HrdController.getAllPermits); 
app.get('/hrd/attendances/:id', Authentication, Authorization('hrd'), HrdController.getAttendanceById);
app.delete('/hrd/employees/:id', Authentication, Authorization('hrd'), HrdController.deleteEmployee);

app.patch('/hrd/permits/:id', Authentication, Authorization('hrd'), HrdController.updatePermitStatus); 

app.use(errorHandler);

server.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})