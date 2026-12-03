import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";

const app = express();
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json())
app.use(cookieParser())

const ACCESS_SECRET = 'secret-access-key'
const REFRESH_SECRET = 'secret-refresh-key'

app.post("/api/login", (req, res) => {
    const accessToken = jwt.sign({role: 'student'}, ACCESS_SECRET, {expiresIn: '15m'});
    const refreshToken = jwt.sign({role: 'student'}, REFRESH_SECRET, {expiresIn: '1d'});

    res.cookie('accessToken', accessToken, {httpOnly: true, maxAge: 15 * 1000 * 60});
    res.cookie('refreshToken', refreshToken, {httpOnly: true, maxAge: 24 * 3600 * 1000});

    res.json({
        accessToken, 
        refreshToken, 
        user:
        { name:"Студент", email: req.body.email }
    });
})

app.post("/api/refresh", (req,res) => {
  // const {refreshToken} = req.body;
  const refreshToken = req.cookies.refreshToken;

  jwt.verify(refreshToken, REFRESH_SECRET, (err) => {
    if(err) return res.status(403).json({message: "Refresh toke expired"});
    const newAccessToken = jwt.sign({role: 'student'}, ACCESS_SECRET, {expiresIn: '15m'});
    res.cookie('accessToken', newAccessToken, {httpOnly: true, maxAge: 24 * 3600 * 1000});
    res.json({
      message: 'Token refreshed'
    })
  })
})

app.get('/api/me', (req, res) => {
  const token = req.cookies.accessToken;

  if (!token) {
    return res.status(401).json({ message: 'Немає доступу' });
  }

  jwt.verify(token, ACCESS_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: 'Токен прострочений' });
    }

    res.json({ role: decoded.role });
  });
});

app.get('/api/courses', (req, res) => {
  res.json(courseDetailsData);
});

app.patch('/api/courses/:id/toggle-module', (req, res) => {
  const token = req.cookies.accessToken;

  if (!token) {
    return res.status(401).json({ message: 'Немає доступу (відсутній токен)' });
  }

  jwt.verify(token, ACCESS_SECRET, (err) => {
    if (err) {
      return res.status(401).json({ message: 'Токен прострочений' });
    }

    const courseId = req.params.id;
    const { moduleName } = req.body;

    console.log('ID з URL:', courseId, 'Тип:', typeof courseId);
    console.log('Тіло запиту:', req.body);

    const targetCourse = courseDetailsData.find((c) => c.id === courseId);
    if (!targetCourse) {
      return res.status(404).json({ message: 'Курс не знайдено' });
    }

    const targetModule = targetCourse.modules.find(
      (m) => m.name === moduleName,
    );
    if (!targetModule) {
      return res.status(404).json({ message: 'Модуль не знайдено' });
    }

    // Інвертуємо статус
    targetModule.isCompleted = !targetModule.isCompleted;
    // Перераховуємо кількість завершених модулів
    targetCourse.completedModules = targetCourse.modules.filter(
      (m) => m.isCompleted,
    ).length;

    res.json({ message: 'Статус збережено', course: targetCourse });
  });
});

app.get('/api/courses/:id', (req, res) => {
  const token = req.cookies.accessToken;

  if(!token) {
    return res.status(401).json({message: "Access token is missing"});
  }

  jwt.verify(token, ACCESS_SECRET, (err) => {
    if(err) {
      return res.status(401).json({message: "Token expired"});
    }

    const courseId = req.params.id;
    const targetCourse = courseDetailsData.find(c => c.id == courseId);
    if(!targetCourse) return res.status(404).json({message: "Course not found"});
    res.json(targetCourse);
  })
})
const PORT = 3001;
app.listen(PORT, () => {
    console.log("Server started on port ", PORT);
})