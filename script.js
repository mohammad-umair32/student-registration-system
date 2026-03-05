const form = document.querySelector('form')
const stdName = document.querySelector('#student-name')
const stdID = document.querySelector('#student-id')
const stdEmail = document.querySelector('#student-email')
const stdNumber = document.querySelector('#number')
const stdContainer = document.querySelector('.students-list')
const submitBtn = document.querySelector('.submit-btn')
console.log(submitBtn);



let editIndex = null;
form.addEventListener('submit',(e)=>{
    e.preventDefault()

    const student = {
        id: stdID.value,
        name: stdName.value,
        email: stdEmail.value,
        contact: stdNumber.value
    }

    let students = JSON.parse(localStorage.getItem("students")) || []

    if(editIndex !== null){
        students[editIndex] = student
        editIndex = null
    }else{
        students.unshift(student)
    }

    localStorage.setItem("students", JSON.stringify(students))

    form.reset()

    submitBtn.textContent = "Submit Details"
    form.scrollIntoView({ behavior: "smooth" })

    displayStudents()
})

function displayStudents() {

    const students = JSON.parse(localStorage.getItem("students")) || [];

    stdContainer.innerHTML = ''

    if (students.length === 0) {
    stdContainer.innerHTML = `
        <p class="no-data">No student record found</p>
    `
    return
    }
    
    students.forEach((student,index) => {
        
        const card = document.createElement('div')
        card.classList.add('student-card')

        if (index === editIndex) {
        card.classList.add("editing");
        }

        card.innerHTML = `
          <div class="student-details">
            <h3>${student.name}</h3>
            <p><strong>ID:</strong> ${student.id}</p>
            <p><strong>Email:</strong> ${student.email}</p>
            <p><strong>Contact:</strong> ${student.contact}</p>
          </div>

          <div class="student-actions">
            <button class="edit-btn"  data-index="${index}">Edit</button>
            <button class="delete-btn" data-index="${index}">Delete</button>
          </div>
        `

        if(students.length > 3){
        stdContainer.style.overflowY = "auto"
        }

        stdContainer.appendChild(card)

        // delete student record 
        const deleteBtn = card.querySelector('.delete-btn')

        deleteBtn.addEventListener('click', () => {
    
        let students = JSON.parse(localStorage.getItem("students")) || []
        students.splice(index, 1)
        localStorage.setItem("students", JSON.stringify(students))

        displayStudents()
        })

        // edit student record
        const editBtn = card.querySelector('.edit-btn')

        editBtn.addEventListener('click', () => {

        let students = JSON.parse(localStorage.getItem("students")) || []

        const student = students[index]

        stdName.value = student.name
        stdID.value = student.id
        stdEmail.value = student.email
        stdNumber.value = student.contact

        editIndex = index
        submitBtn.textContent = "Update Student"
        displayStudents()

        })


    });
}

displayStudents()
