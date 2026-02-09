const cl = console.log;
let stuform = document.getElementById('stuform');
let stdcontainer = document.getElementById('stdcontainer');
let fnameControl = document.getElementById('fname');
let lnameControl = document.getElementById('lname');
let emailControl = document.getElementById('email');
let contactControl = document.getElementById('contact');
let stuaddbtn = document.getElementById('stuaddbtn');
let stuupdatebtn = document.getElementById('stuupdatebtn');
const emptyMsg = document.getElementById('emptyMsg');
let stuArr = [
    {
        stdID: uuid(),
        fname: 'fghh',
        lname: 'fchis',
        email: 'xxh@gmail.com',
        contact: 1234567890
    }]
function uuid() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'
        .replace(/[xy]/g, function (c) {
            const r = Math.random() * 16 | 0,
                v = c == 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
}

function checkEmptyTodo() {
    if (stuArr.length === 0) {
        emptyMsg.style.display = 'block';
        emptyMsg.innerText = 'Student data is not added yet!!!';
        stdcontainer.innerHTML = ''; // clear table if empty
    } else {
        emptyMsg.style.display = 'none';
    }
}


function onRemove(ele) {
    let removeID = ele.closest('tr').id;
    cl(removeID);

    let getIndex = stuArr.findIndex(std => std.stdID === removeID);
    cl(getIndex);

    stuArr.splice(getIndex, 1);

    ele.closest('tr').remove();
    checkEmptyTodo(); // ✅ check after removing


}
//edit stu
let editID;
function onEdit(ele) {
    editID = ele.closest('tr').id;
    cl(editID);

    let Editobj = stuArr.find(p => p.stdID === editID)
    cl(Editobj);


    //patch


    fnameControl.value = Editobj.fname,
        lnameControl.value = Editobj.lname,
        emailControl.value = Editobj.email
    contactControl.value = Editobj.contact

    //hide Add btn and  show update  btn

    stuaddbtn.classList.add('d-none');
    stuupdatebtn.classList.remove('d-none');


}

//update function
function onstuupdate() {
    let updatedId = editID;
    cl(updatedId)

    let updatedobj = {

        fname: fnameControl.value,
        lname: lnameControl.value,
        email: emailControl.value,
        contact: contactControl.value,
        stdID: updatedId
    }
    cl(updatedobj);

    stuform.reset();
    //hide update btn and  show ADD btn

    stuaddbtn.classList.remove('d-none');
    stuupdatebtn.classList.add('d-none');

    //get index number
    let getIndex = stuArr.findIndex(std => std.stdID === updatedId);
    cl(getIndex);

    stuArr[getIndex] = updatedobj;

    let tr = document.getElementById(updatedId);

    cl(tr);

    let trChild = tr.children//selection method

    trChild[1].innerHTML = updatedobj.fname;
    trChild[2].innerHTML = updatedobj.lname;

    trChild[3].innerHTML = updatedobj.email;

    trChild[4].innerHTML = updatedobj.contact;




}

//add stu
function onstuform(eve) {
    eve.preventDefault();
    cl(eve);
    cl('submited')
    let stdObj =
    {

        fname: fnameControl.value,
        lname: lnameControl.value,
        email: emailControl.value,
        contact: contactControl.value,
        stdID: uuid()

    }
    cl(stdObj)
    stuform.reset();
    stuArr.push(stdObj);
    createtable(stuArr);
    checkEmptyTodo(); // ✅ check after adding
}


function createtable(arr) {
    let result = '';
    arr.forEach((ele, i) => {
        // cl(ele);
        result += `<tr id='${ele.stdID}'>
                            <td>${i + 1}</td>
                            <td>${ele.fname}</td>
                            <td>${ele.lname}</td>
                            <td>${ele.email}</td>
                            <td>${ele.contact}</td>
                      <td> <i onclick="onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-success"></i></td>
                            <td><i onclick="onRemove(this)" class="fa-solid fa-trash fa-2x text-danger"></i></td>
                        </tr>
    `
    });
    stdcontainer.innerHTML = result;

}

createtable(stuArr);





stuform.addEventListener('submit', onstuform)
stuupdatebtn.addEventListener('click', onstuupdate)












