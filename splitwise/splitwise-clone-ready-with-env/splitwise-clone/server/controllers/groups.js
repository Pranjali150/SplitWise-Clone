import { pool } from '../models/db.js';

export async function createGroup(req,res){
  const {name, members=[]} = req.body;
  const creator = req.user.id;
  const [r] = await pool.query('INSERT INTO groups (name, created_by) VALUES (?,?)',[name,creator]);
  const gid = r.insertId;
  const allMembers = Array.from(new Set([...members, creator]));
  const values = allMembers.map(uid=>[gid, uid, uid===creator?'admin':'member']);
  if(values.length){
    await pool.query('INSERT INTO group_members (group_id,user_id,role) VALUES ?',[values]);
  }
  res.json({group:{id:gid, name}, members: allMembers});
}

export async function addMember(req,res){
  const {groupId, userId} = req.body;
  await pool.query('INSERT IGNORE INTO group_members (group_id,user_id,role) VALUES (?,?,?)',[groupId,userId,'member']);
  res.json({success:true});
}

export async function removeMember(req,res){
  const {groupId, userId} = req.body;
  await pool.query('DELETE FROM group_members WHERE group_id=? AND user_id=?',[groupId,userId]);
  res.json({success:true});
}

export async function listGroups(req,res){
  const uid = req.user.id;
  const [rows] = await pool.query(`SELECT g.id,g.name,g.created_at
    FROM group_members gm JOIN groups g ON gm.group_id=g.id
    WHERE gm.user_id=?`,[uid]);
  res.json({groups:rows});
}

export async function groupDetails(req,res){
  const gid = req.params.id;
  const [[g]] = await pool.query('SELECT * FROM groups WHERE id=?',[gid]);
  const [members] = await pool.query(`SELECT u.id,u.name FROM group_members gm JOIN users u ON gm.user_id=u.id WHERE gm.group_id=?`,[gid]);
  res.json({group:g, members});
}
