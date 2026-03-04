const form = document.querySelector('form')
const stdName = document.querySelector('#student-name')
const stdID = document.querySelector('#student-id')
const stdEmail = document.querySelector('#student-email')
const stdNumber = document.querySelector('#number')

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
})
