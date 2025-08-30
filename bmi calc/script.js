function calculateBMI(){
    let weightinput = prompt("What's your weight is kg:");
    let heightinput = prompt("What's your height is cm:");

    let weight = parseFloat(weightinput);
    let heightCm = parseFloat(heightinput);

    let height = heightCm / 100;

    let bmi = weight / (height**2);

    document.getElementById("result").innerHTML=`Your BMI is: ${bmi.toFixed(2)}`;
}