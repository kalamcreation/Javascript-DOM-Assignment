const dob = document.getElementById("dob");

const calculateBtn = document.getElementById("calculateBtn");

const years = document.getElementById("years");

const months = document.getElementById("months");

const days = document.getElementById("days");

const nextBirthday = document.getElementById("nextBirthday");

calculateBtn.addEventListener("click", () => {

    if (dob.value === "") {

        alert("Please select your Date of Birth.");

        return;
    }

    const birthDate = new Date(dob.value);

    const today = new Date();

    let ageYears = today.getFullYear() - birthDate.getFullYear();

    let ageMonths = today.getMonth() - birthDate.getMonth();

    let ageDays = today.getDate() - birthDate.getDate();

    if (ageDays < 0) {

        ageMonths--;

        const previousMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        ).getDate();

        ageDays += previousMonth;
    }

    if (ageMonths < 0) {

        ageYears--;

        ageMonths += 12;
    }

    years.innerText = `${ageYears} Years`;

    months.innerText = ageMonths;

    days.innerText = ageDays;

    // Next Birthday

    let next = new Date(
        today.getFullYear(),
        birthDate.getMonth(),
        birthDate.getDate()
    );

    if (next < today) {

        next.setFullYear(today.getFullYear() + 1);

    }

    const diff = next - today;

    const daysLeft = Math.ceil(
        diff / (1000 * 60 * 60 * 24)
    );

    nextBirthday.innerText =
        `🎉 Next Birthday in ${daysLeft} day(s)`;

});