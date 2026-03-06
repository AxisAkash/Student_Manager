let addBtn=document.getElementById("addBtn")
let nameInput=document.getElementById("name")
let rollInput=document.getElementById("roll")
let list=document.getElementById("studentList")

let students = JSON.parse(localStorage.getItem("students")) || []

nameInput.addEventListener("input",function(){
addBtn.disabled=nameInput.value.trim()===""
})

nameInput.addEventListener("keypress",function(e){

if(e.key==="Enter"){
addBtn.click()
}

})

function saveStudents(){

localStorage.setItem("students",JSON.stringify(students))

}

function showToast(msg){

let t=document.getElementById("toast")

t.textContent=msg
t.classList.add("show")

setTimeout(()=>t.classList.remove("show"),2000)

}

function render(){

list.innerHTML=""

students.forEach((student,index)=>{

let li=document.createElement("li")

let avatar=document.createElement("i")
avatar.className="fa fa-user-circle"

let check=document.createElement("input")
check.type="checkbox"
check.checked=student.present

check.onchange=function(){

student.present=check.checked

saveStudents()

updateAttendance()

li.classList.toggle("present",check.checked)

}

let span=document.createElement("span")

span.className="student-info"
span.textContent=student.roll+" – "+student.name

let edit=document.createElement("button")

edit.innerHTML='<i class="fa fa-edit"></i>'

edit.onclick=function(){

let newRoll=prompt("Edit Roll",student.roll)
let newName=prompt("Edit Name",student.name)

if(newRoll && newName){

student.roll=newRoll
student.name=newName

saveStudents()
render()

}

}

let del=document.createElement("button")

del.innerHTML='<i class="fa fa-trash"></i>'

del.onclick=function(){

if(confirm("Delete student?")){

students.splice(index,1)

saveStudents()
render()

}

}

if(student.present) li.classList.add("present")

li.append(avatar,check,span,edit,del)

list.appendChild(li)

})

updateCount()
updateAttendance()

}

addBtn.onclick=function(){

let name=nameInput.value.trim()
let roll=rollInput.value.trim()

if(name===""||roll==="") return

if(students.some(s=>s.roll===roll)){

showToast("Roll already exists!")
return

}

students.push({roll,name,present:false})

saveStudents()
render()

showToast("Student added!")

nameInput.value=""
rollInput.value=""

addBtn.disabled=true

}

function updateCount(){

document.getElementById("total").textContent=
"Total students: "+students.length

}

function updateAttendance(){

let present=students.filter(s=>s.present).length
let absent=students.length-present

document.getElementById("attendance").textContent=
"Present: "+present+" | Absent: "+absent

let percent=(present/students.length)*100 || 0

document.getElementById("progressBar").style.width=percent+"%"

}

document.getElementById("search").addEventListener("input",function(){

let text=this.value.toLowerCase()

Array.from(list.children).forEach(li=>{

let name=li.querySelector(".student-info").textContent.toLowerCase()

li.style.display=name.includes(text)?"":"none"

})

})

document.getElementById("sortBtn").onclick=function(){

students.sort((a,b)=>a.name.localeCompare(b.name))

saveStudents()
render()

}

document.getElementById("highlightBtn").onclick=function(){

Array.from(list.children).forEach(li=>li.classList.remove("highlight"))

if(list.firstElementChild){

list.firstElementChild.classList.add("highlight")

}

}

document.getElementById("exportBtn").onclick=function(){

let csv="Roll,Name,Present\n"

students.forEach(s=>{

csv+=`${s.roll},${s.name},${s.present?"Yes":"No"}\n`

})

let blob=new Blob([csv],{type:"text/csv"})

let url=URL.createObjectURL(blob)

let a=document.createElement("a")

a.href=url
a.download="students.csv"

a.click()

}

let themeToggle=document.getElementById("themeToggle")

themeToggle.onclick=function(){

document.body.classList.toggle("dark")

if(document.body.classList.contains("dark")){

themeToggle.innerHTML='<i class="fa fa-sun"></i> Light Mode'

}else{

themeToggle.innerHTML='<i class="fa fa-moon"></i> Dark Mode'

}

}

render()