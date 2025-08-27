import { pool } from '../models/db.js';
import XLSX from 'xlsx';
import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';

export async function exportCSV(req,res){
  const uid = req.user.id;
  const {from=null, to=null, group_id=null, friend_id=null} = req.query;
  let sql = 'SELECT * FROM expenses WHERE 1=1';
  const params = [];
  if(group_id){ sql+=' AND group_id=?'; params.push(group_id); }
  if(friend_id){ sql+=' AND friend_id=?'; params.push(friend_id); }
  if(from){ sql+=' AND created_at >= ?'; params.push(from); }
  if(to){ sql+=' AND created_at <= ?'; params.push(to); }
  const [rows] = await pool.query(sql, params);

  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'expenses');
  const buf = XLSX.write(wb, {bookType:'csv', type:'buffer'});
  res.setHeader('Content-Type','text/csv');
  res.setHeader('Content-Disposition','attachment; filename="expenses.csv"');
  res.send(buf);
}

export async function exportPDF(req,res){
  const {group_id=null, friend_id=null} = req.query;
  let sql = 'SELECT * FROM expenses WHERE 1=1';
  const params = [];
  if(group_id){ sql+=' AND group_id=?'; params.push(group_id); }
  if(friend_id){ sql+=' AND friend_id=?'; params.push(friend_id); }
  const [rows] = await pool.query(sql, params);

  const doc = new PDFDocument();
  res.setHeader('Content-Type','application/pdf');
  res.setHeader('Content-Disposition','attachment; filename="report.pdf"');
  doc.pipe(res);
  doc.fontSize(18).text('SplitWise Clone Report',{underline:true});
  doc.moveDown();
  rows.forEach(r=>{
    doc.fontSize(12).text(`${r.created_at}: ${r.description} - ₹${r.amount} (payer ${r.payer_id})`);
  });
  doc.end();
}
