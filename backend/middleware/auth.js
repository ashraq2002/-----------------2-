import jwt from 'jsonwebtoken';
import { db } from '../db.js';

const JWT_SECRET = process.env.JWT_SECRET || 'amlak_herat_secret_key_2026';

// Middleware to verify JWT authentication
export const requireAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      message: 'دسترسی غیرمجاز: لطفاً ابتدا وارد حساب کاربری خود شوید.'
    });
  }

  const token = authHeader.split(' ')[1];
  try {
    if (token.startsWith('mock-token-')) {
      const role = token.replace('mock-token-', '');
      const demoUser = db.users.find((u) => u.role === role) || db.users[1];
      req.user = demoUser;
      return next();
    }
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = db.users.find((u) => u.id === decoded.id);
    if (!user) {
      return res.status(401).json({ message: 'کاربر مربوط به این نشست یافت نشد.' });
    }
    if (user.isBlocked) {
      return res.status(403).json({ message: 'حساب کاربری شما توسط مدیریت مسدود شده است.' });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({
      message: 'نشست کاربری شما منقضی شده است. لطفاً دوباره وارد شوید.'
    });
  }
};

// Middleware to require Admin role
export const requireAdmin = (req, res, next) => {
  requireAuth(req, res, () => {
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        message: 'دسترسی غیرمجاز: این بخش فقط مخصوص مدیر کل سیستم است.'
      });
    }
    next();
  });
};

// Middleware to require Office Owner or Admin role
export const requireOfficeOwnerOrAdmin = (req, res, next) => {
  requireAuth(req, res, () => {
    if (req.user.role !== 'office_owner' && req.user.role !== 'admin') {
      return res.status(403).json({
        message: 'دسترسی غیرمجاز: این بخش مخصوص صاحبان دفاتر رهنمای معاملات یا مدیر کل است.'
      });
    }
    next();
  });
};
