var username = prompt("Enter Your Name");
if (!isNaN(username)) {
    alert("Please enter correct name");
} else {
    var rollNumber = prompt("Enter Your Roll Number");
}

if (isNaN(rollNumber)) {
    alert("Please enter numbers only");
} else {
    var maths = +prompt("Enter the number of Maths");
    if (isNaN(maths) || maths > 150 || maths < 0) {
        alert("Invalid Maths marks");
    } else {
        var urdu = +prompt("Enter the number of Urdu");
        if (isNaN(urdu) || urdu > 150 || urdu < 0) {
            alert("Invalid Urdu marks");
        } else {
            var english = +prompt("Enter Your English Marks");
            if (isNaN(english) || english > 150 || english < 0) {
                alert("Invalid English marks");
            } else {
                var physics = +prompt("Enter Your Physics Marks");
                if (isNaN(physics) || physics > 130 || physics < 0) {
                    alert("Invalid Physics marks");
                } else {
                    var computer = +prompt("Enter Your Computer Marks");
                    if (isNaN(computer) || computer > 110 || computer < 0) {
                        alert("Invalid Computer marks");
                    } else {
                        var isl = +prompt("Enter Your Islamiat Marks");
                        if (isNaN(isl) || isl > 100 || isl < 0) {
                            alert("Invalid Islamiat marks");
                        } else {
                            // ✅ Total & Percentage
                            var total = maths + urdu + english + physics + computer + isl;
                            var percentage = total / 790 * 100;
                            var grade = "";

                            if (percentage > 80) grade = "A";
                            else if (percentage > 70) grade = "B";
                            else if (percentage > 60) grade = "C";
                            else if (percentage > 50) grade = "D";
                            else if (percentage > 40) grade = "E";
                            else grade = "F";

                            // ✅ Build Bootstrap Table
                            var table = `
                              <table class="table table-bordered table-hover w-50 mx-auto">
                                <thead class="table-dark">
                                  <tr>
                                    <th colspan="2" class="text-center">HSSC 1 AND 2 RESULT</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  <tr><th>Name</th><td>${username}</td></tr>
                                  <tr><th>Roll Number</th><td>${rollNumber}</td></tr>
                                  <tr><th>Maths</th><td>${maths}</td></tr>
                                  <tr><th>Urdu</th><td>${urdu}</td></tr>
                                  <tr><th>English</th><td>${english}</td></tr>
                                  <tr><th>Physics</th><td>${physics}</td></tr>
                                  <tr><th>Computer</th><td>${computer}</td></tr>
                                  <tr><th>Islamiat</th><td>${isl}</td></tr>
                                  <tr><th>Total</th><td>${total}</td></tr>
                                  <tr><th>Percentage</th><td>${percentage.toFixed(2)}%</td></tr>
                                  <tr><th>Grade</th><td>${grade}</td></tr>
                                </tbody>
                              </table>
                            `;

                            document.getElementById("result").innerHTML = table;
                            
                        }
                    }
                }
            }
        }
    }
}
