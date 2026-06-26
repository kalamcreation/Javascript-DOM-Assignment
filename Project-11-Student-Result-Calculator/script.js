const bangla = document.getElementById("bangla");
const english = document.getElementById("english");
const math = document.getElementById("math");

const total = document.getElementById("total");
const average = document.getElementById("average");
const percentage = document.getElementById("percentage");
const grade = document.getElementById("grade");
const status = document.getElementById("status");
const remarks = document.getElementById("remarks");

const calculateBtn = document.getElementById("calculateBtn");

calculateBtn.addEventListener("click", () => {

    const b = Number(bangla.value);
    const e = Number(english.value);
    const m = Number(math.value);

    if (
        bangla.value === "" ||
        english.value === "" ||
        math.value === ""
    ) {
        alert("Please enter all marks.");
        return;
    }

    if (
        b < 0 || b > 100 ||
        e < 0 || e > 100 ||
        m < 0 || m > 100
    ) {
        alert("Marks must be between 0 and 100.");
        return;
    }

    const totalMarks = b + e + m;
    const avg = totalMarks / 3;
    const percent = avg;

    let studentGrade = "";
    let studentStatus = "";
    let studentRemarks = "";

    if (b < 33 || e < 33 || m < 33) {

        studentGrade = "F";
        studentStatus = "Fail";
        studentRemarks = "Better Luck Next Time";

    } else if (avg >= 80) {

        studentGrade = "A+";
        studentStatus = "Pass";
        studentRemarks = "Excellent";

    } else if (avg >= 70) {

        studentGrade = "A";
        studentStatus = "Pass";
        studentRemarks = "Very Good";

    } else if (avg >= 60) {

        studentGrade = "B";
        studentStatus = "Pass";
        studentRemarks = "Good";

    } else if (avg >= 50) {

        studentGrade = "C";
        studentStatus = "Pass";
        studentRemarks = "Average";

    } else if (avg >= 33) {

        studentGrade = "D";
        studentStatus = "Pass";
        studentRemarks = "Needs Improvement";

    } else {

        studentGrade = "F";
        studentStatus = "Fail";
        studentRemarks = "Failed";

    }

    total.innerText = `Total : ${totalMarks}`;
    average.innerText = `Average : ${avg.toFixed(2)}`;
    percentage.innerText = `Percentage : ${percent.toFixed(2)}%`;
    grade.innerText = `Grade : ${studentGrade}`;
    status.innerText = `Status : ${studentStatus}`;
    remarks.innerText = `Remarks : ${studentRemarks}`;

});