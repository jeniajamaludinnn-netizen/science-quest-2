const studentBtn = document.getElementById("studentBtn");
const teacherBtn = document.getElementById("teacherBtn");

studentBtn.addEventListener("click", function () {
  window.location.href = "student.html";
});

teacherBtn.addEventListener("click", function () {
  window.location.href = "teacher.html";
});
