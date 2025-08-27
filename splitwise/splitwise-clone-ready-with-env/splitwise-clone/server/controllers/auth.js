import { pool } from '../models/db.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export async function signup(req, res){
  const {name, email, password} = req.body;
  if(!name || !email || !password) return res.status(400).json({error:'Missing fields'});
  const hash = await bcrypt.hash(password, 10);
  try{
    const [rows] = await pool.query('INSERT INTO users (name,email,password_hash) VALUES (?,?,?)',[name,email,hash]);
    const id = rows.insertId;
    const token = jwt.sign({id, email, name}, process.env.JWT_SECRET, {expiresIn:'7d'});
    res.json({token, user:{id, name, email}});
  }catch(e){
    if(e.code==='ER_DUP_ENTRY') return res.status(409).json({error:'Email already used'});
    res.status(500).json({error:e.message});
  }
}

export async function login(req, res){
  const {email, password} = req.body;
  const [[user]] = await pool.query('SELECT * FROM users WHERE email=?',[email]);
  if(!user) return res.status(401).json({error:'Invalid credentials'});
  const ok = await bcrypt.compare(password, user.password_hash);
  if(!ok) return res.status(401).json({error:'Invalid credentials'});
  const token = jwt.sign({id:user.id, email:user.email, name:user.name}, process.env.JWT_SECRET, {expiresIn:'7d'});
  res.json({token, user:{id:user.id, name:user.name, email:user.email, avatar:user.avatar}});
}

export async function me(req,res){
  const [[user]] = await pool.query('SELECT id,name,email,avatar FROM users WHERE id=?',[req.user.id]);
  res.json({user});
}
