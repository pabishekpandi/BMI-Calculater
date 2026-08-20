function bmicheck() {
    var heightcm = parseFloat(document.getElementById("height").value);
    var widthbmi = parseFloat(document.getElementById("width").value);
    var age = document.getElementById("agediffer").value;

    if (isNaN(heightcm) || heightcm <= 0) {
        alert("Enter the correct height !");
        return;
    }
    if (isNaN(widthbmi) || widthbmi <= 0) {
        alert("Enter the correct weight !");
        return;
    }

    var heightm = heightcm / 100;
    var bmi = widthbmi / (heightm * heightm);
    document.getElementById("result").innerHTML = "Your BMI is: " + bmi.toFixed(2);

    if (age === "teen") {
        calculationchild(bmi);
    } else {
        calculationadult(bmi);
    }
}

function calculationadult(bmi) {
    var status = "";
    if (bmi < 18.5) {
        status = "Underweight";
    }
    else if (bmi >= 18.5 && bmi <= 24.9) {
        status = "Normal Weight";
    }
    else if (bmi >= 25 && bmi <= 29.9) {
        status = "Overweight";
    }
    else if (bmi >= 30 && bmi <= 34.9) {
        status = "Obese (Class I)";
    }
    else if (bmi >= 35 && bmi <= 39.9) {
        status = "Obese (Class II)";
    }
    else {
        status = "Obese (Class III)";
    }
    document.getElementById("status").innerHTML = status;
}

function calculationchild(bmi) {
    var status = "";
    if (bmi < 14.0) {
        status = "Underweight (Below 5th Percentile)";
    } else if (bmi >= 14.0 && bmi < 21.0) {
        status = "Healthy Weight (5th to 85th Percentile)";
    } else if (bmi >= 21.0 && bmi < 24.0) {
        status = "Overweight (85th to 95th Percentile)";
    } else {
        status = "Obesity (Above 95th Percentile)";
    }
    document.getElementById("status").innerHTML = status;
}
