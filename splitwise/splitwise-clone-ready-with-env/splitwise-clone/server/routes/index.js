import { Router } from 'express';
import * as Auth from '../controllers/auth.js';
import * as Friends from '../controllers/friends.js';
import * as Groups from '../controllers/groups.js';
import * as Expenses from '../controllers/expenses.js';
import * as Reports from '../controllers/reports.js';
import { auth } from '../middleware/auth.js';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

const router = Router();

// auth
router.post('/auth/signup', Auth.signup);
router.post('/auth/login', Auth.login);
router.get('/auth/me', auth, Auth.me);

// friends
router.post('/friends/add', auth, Friends.addFriend);
router.get('/friends', auth, Friends.listFriends);

// groups
router.post('/groups', auth, Groups.createGroup);
router.post('/groups/add', auth, Groups.addMember);
router.post('/groups/remove', auth, Groups.removeMember);
router.get('/groups', auth, Groups.listGroups);
router.get('/groups/:id', auth, Groups.groupDetails);

// file upload storage
const storage = multer.diskStorage({
  destination: (req, file, cb)=> cb(null, 'uploads'),
  filename: (req, file, cb)=> cb(null, Date.now()+'-'+file.originalname)
});
const upload = multer({storage});

// expenses
router.post('/expenses', auth, upload.single('receipt'), Expenses.addExpense);
router.put('/expenses', auth, Expenses.editExpense);
router.delete('/expenses/:id', auth, Expenses.deleteExpense);
router.get('/expenses', auth, Expenses.listExpenses);

router.get('/balances', auth, Expenses.balancesForUser);
router.post('/settle', auth, Expenses.settleUp);

// reports
router.get('/export/csv', auth, Reports.exportCSV);
router.get('/export/pdf', auth, Reports.exportPDF);

export default router;
