const form = document.querySelector('form')
const stdName = document.querySelector('#student-name')
const stdID = document.querySelector('#student-id')
const stdEmail = document.querySelector('#student-email')
const stdNumber = document.querySelector('#number')
const stdContainer = document.querySelector('.students-container')


form.addEventListener('submit',(e)=>{
    e.preventDefault()
    const student = {
        id: stdID.value,
        name: stdName.value,
        email: stdEmail.value,
        contact: stdNumber.value
    }

    let students = JSON.parse(localStorage.getItem("students")) || [];
    students.push(student)
    localStorage.setItem("students", JSON.stringify(students));

    console.log(students)

    form.reset()

    displayStudents()
})

function displayStudents() {

    const students = JSON.parse(localStorage.getItem("students")) || [];

    stdContainer.innerHTML = `<h2 class="rightHead">Registered Students</h2>`
    
    students.forEach((student) => {
        
        const card = document.createElement('div')
        card.classList.add('student-card')

        card.innerHTML = `
          <div class="student-details">
            <h3>${student.name}</h3>
            <p><strong>ID:</strong> ${student.id}</p>
            <p><strong>Email:</strong> ${student.email}</p>
            <p><strong>Contact:</strong> ${student.contact}</p>
          </div>

          <div class="student-actions">
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
          </div>
        `

        stdContainer.appendChild(card)
    });
}

displayStudents()
