import { pool } from '../models/db.js';
import { computeBalances, simplifyDebts } from '../utils/balance.js';

export async function addExpense(req,res){
  const {amount, description, split_type, payer_id, splits, group_id=null, friend_id=null} = req.body;
  const receiptPath = req.file ? '/uploads/'+req.file.filename : null;
  const [r] = await pool.query(`INSERT INTO expenses (amount, description, payer_id, split_type, group_id, friend_id, receipt)
    VALUES (?,?,?,?,?,?,?)`, [amount, description, payer_id, split_type, group_id, friend_id, receiptPath]);
  const eid = r.insertId;
  if(Array.isArray(splits) && splits.length){
    const values = splits.map(s=>[eid, s.user_id, s.share_amount, s.percentage ?? null]);
    await pool.query('INSERT INTO expense_splits (expense_id,user_id,share_amount,percentage) VALUES ?', [values]);
  }
  res.json({expense_id:eid, receipt:receiptPath});
}

export async function editExpense(req,res){
  const {id, amount, description, split_type, splits} = req.body;
  await pool.query('UPDATE expenses SET amount=?, description=?, split_type=? WHERE id=?',[amount, description, split_type, id]);
  if(Array.isArray(splits)){
    await pool.query('DELETE FROM expense_splits WHERE expense_id=?',[id]);
    const values = splits.map(s=>[id, s.user_id, s.share_amount, s.percentage ?? null]);
    if(values.length) await pool.query('INSERT INTO expense_splits (expense_id,user_id,share_amount,percentage) VALUES ?',[values]);
  }
  res.json({success:true});
}

export async function deleteExpense(req,res){
  const {id} = req.params;
  await pool.query('DELETE FROM expense_splits WHERE expense_id=?',[id]);
  await pool.query('DELETE FROM expenses WHERE id=?',[id]);
  res.json({success:true});
}

export async function listExpenses(req,res){
  const {group_id=null, friend_id=null} = req.query;
  let sql = 'SELECT * FROM expenses WHERE 1=1';
  const params = [];
  if(group_id){ sql+=' AND group_id=?'; params.push(group_id); }
  if(friend_id){ sql+=' AND friend_id=?'; params.push(friend_id); }
  const [rows] = await pool.query(sql, params);
  res.json({expenses:rows});
}

export async function balancesForUser(req,res){
  const uid = req.user.id;
  // get all expenses/splits involving this user (as payer or split participant)
  const [expenses] = await pool.query(`SELECT * FROM expenses e
    WHERE e.payer_id=? OR e.id IN (SELECT expense_id FROM expense_splits WHERE user_id=?)`, [uid, uid]);
  const [splits] = await pool.query(`SELECT es.* FROM expense_splits es
    WHERE es.expense_id IN (?)`, [expenses.length ? expenses.map(e=>e.id) : [0]]);
  const [settlements] = await pool.query(`SELECT * FROM settlements WHERE payer_id=? OR payee_id=?`, [uid, uid]);

  const balances = computeBalances(expenses, splits, settlements);
  const transfers = simplifyDebts(balances);
  res.json({balances, transfers});
}

export async function settleUp(req,res){
  const {payer_id, payee_id, amount, note} = req.body;
  await pool.query('INSERT INTO settlements (payer_id,payee_id,amount,note) VALUES (?,?,?,?)',[payer_id,payee_id,amount,note||null]);
  res.json({success:true});
}
