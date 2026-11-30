const KEY='campusdesk-students-v1';
const starter=[
{id:'CS-2026-01',name:'Ayesha Khan',department:'Computer Science',email:'ayesha@example.com',status:'Active'},
{id:'BS-2026-02',name:'Hamza Ali',department:'Business',email:'hamza@example.com',status:'Active'},
{id:'EN-2026-03',name:'Sara Ahmed',department:'Engineering',email:'sara@example.com',status:'Inactive'},
{id:'ED-2026-04',name:'Usman Malik',department:'Education',email:'usman@example.com',status:'Active'}
];
const $=s=>document.querySelector(s);
let students=load();
function load(){try{const saved=localStorage.getItem(KEY);return saved?JSON.parse(saved):[...starter]}catch{return [...starter]}}
function save(){localStorage.setItem(KEY,JSON.stringify(students))}
function initials(name){return name.trim().split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase()}
function render(){
 const q=$('#search').value.trim().toLowerCase(),dep=$('#filter').value;
 const shown=students.filter(s=>[s.name,s.id,s.email,s.department].some(v=>v.toLowerCase().includes(q))&&(dep==='all'||s.department===dep));
 $('#total').textContent=students.length;$('#active').textContent=students.filter(s=>s.status==='Active').length;
 $('#departments').textContent=new Set(students.map(s=>s.department)).size;$('#count').textContent=`Showing ${shown.length} of ${students.length} records`;
 const body=$('#rows');body.replaceChildren();
 shown.forEach(s=>{
  const tr=document.createElement('tr');
  const values=[s.name,s.id,s.department,s.email];
  values.forEach((v,i)=>{const td=document.createElement('td');td.textContent=v;if(i===0)td.textContent=initials(s.name)+'  '+s.name;tr.appendChild(td)});
  const st=document.createElement('td'),pill=document.createElement('span');pill.className='pill '+s.status.toLowerCase();pill.textContent=s.status;st.appendChild(pill);tr.appendChild(st);
  const act=document.createElement('td'),wrap=document.createElement('div');wrap.className='row-actions';
  const edit=document.createElement('button');edit.textContent='Edit';edit.onclick=()=>openModal(s.id);
  const del=document.createElement('button');del.textContent='Delete';del.className='delete';del.onclick=()=>removeStudent(s.id);
  wrap.append(edit,del);act.appendChild(wrap);tr.appendChild(act);body.appendChild(tr);
 });
 $('#empty').classList.toggle('hidden',shown.length!==0);
}
function openModal(id=''){
 $('#student-form').reset();$('#error').textContent='';$('#editing').value=id;
 const s=students.find(x=>x.id===id);$('#modal-title').textContent=s?'Edit student':'Add a student';$('#save').textContent=s?'Save changes':'Save student';
 $('#student-id').disabled=!!s;
 if(s){$('#name').value=s.name;$('#student-id').value=s.id;$('#department').value=s.department;$('#email').value=s.email;$('#status').value=s.status}
 $('#backdrop').classList.remove('hidden');$('#name').focus();
}
function closeModal(){$('#backdrop').classList.add('hidden');$('#student-id').disabled=false}
function removeStudent(id){const s=students.find(x=>x.id===id);if(s&&confirm(`Delete ${s.name}'s record?`)){students=students.filter(x=>x.id!==id);save();render()}}
$('#student-form').addEventListener('submit',e=>{
 e.preventDefault();const oldId=$('#editing').value;
 const s={id:$('#student-id').value.trim(),name:$('#name').value.trim(),department:$('#department').value,email:$('#email').value.trim(),status:$('#status').value};
 if(students.some(x=>x.id.toLowerCase()===s.id.toLowerCase()&&x.id!==oldId)){$('#error').textContent='That student ID already exists. Use a unique ID.';return}
 students=oldId?students.map(x=>x.id===oldId?s:x):[...students,s];save();render();closeModal();
});
$('#add-btn').onclick=()=>openModal();$('#close').onclick=closeModal;$('#cancel').onclick=closeModal;
$('#backdrop').addEventListener('click',e=>{if(e.target===$('#backdrop'))closeModal()});
$('#search').addEventListener('input',render);$('#filter').addEventListener('change',render);
$('#reset').onclick=()=>{if(confirm('Restore the original sample records? Your changes will be lost.')){students=[...starter];save();$('#search').value='';$('#filter').value='all';render()}};
render();
