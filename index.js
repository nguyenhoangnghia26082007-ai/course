let coursesAPi = 'http://localhost:3000/courses';
let inputname = document.querySelector('#name');
let inputdescription = document.querySelector('#description');
function start() {
    getCourses(renderCourses)
    handleCreateCourse();
}
start();

function getCourses(callback) {
    fetch(coursesAPi)
        .then(function(response) {
            return response.json();
        })
        .then(callback);    } 
function renderCourses(courses) {
let listCoursesblock = document.getElementById("list-course");
let htmls = courses.map(function(course){
    return `
        <li class="course-item-${course.id}">
        <h4>${course.name}</h4>
        <p>${course.description}</p>
        <button type="button" onclick="handleDeleteCourse('${course.id}')">Xóa</button>
        <button type="button" onclick="handleEditCourse('${course.id}')">Sửa</button> 
        </li>
    `
})
listCoursesblock.innerHTML = htmls.join('');

}
handleEditCourse = function(id) {
inputname.value = document.querySelector(`.course-item-${id} h4`).innerText;
inputdescription.value = document.querySelector(`.course-item-${id} p`).innerText;
let updatecourse = document.getElementById("update-course");
updatecourse.onclick = function() {
 let options = {
    method : 'PUT',
    body: JSON.stringify({
        name: inputname.value,
        description: inputdescription.value
    })};
fetch(`${coursesAPi}/${id}`, options)
.then(function(response) {
    return response.json();
})
    .then(function() {        getCourses(renderCourses);
    }); 
}}
   

handleDeleteCourse = function(id) {
    let options = {
        method: 'DELETE'
    };
    fetch(`${coursesAPi}/${id}`, options)
        .then(function() {
            let courseItem = document.querySelector(`.course-item-${id}`);
            if(courseItem) {
                courseItem.remove();
            }
        })
          .catch(function(error){
            alert("Delete error:");
        });

}
function createCourse(data, callback) {
    let options = {
        method: 'POST',
        body: JSON.stringify(data)
    };
    fetch(coursesAPi, options)
        .then(function(response) {
            return response.json();
        })
        .then(callback);
}
function handleCreateCourse() {
    let addcourse = document.getElementById("add-course");
    addcourse.onclick = function() {
        let name = document.querySelector("input[name='name']").value;
        let description = document.querySelector("input[name='description']").value;
        console.log(name);
        let formData = {
            name: name,
            description: description
        };
        createCourse(formData, function() {
            getCourses(renderCourses);
        });
    }
} 
