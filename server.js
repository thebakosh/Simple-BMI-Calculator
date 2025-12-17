const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

app.use(express.static('example'));
app.use(express.urlencoded({extended: true}))


class BMICalculator{
    calculateBMI(weight, height) {
        return (weight / (height * height)).toFixed(2);
    }

    getCategory(bmi){
        if (bmi < 18.5) return 'Underweight';
        if (bmi < 24.9) return 'Normal weight';
        if (bmi < 29.9) return 'Overweight';
        return 'Obese';
    }

    getColor(category){
        const colors = {
        'Underweight': '#3498db',   
        'Normal weight': '#27ae60',       
        'Overweight': '#f39c12',       
        'Obese': '#e74c3c'              
        };
        return colors[category];
    }
}

const bmiCal = new BMICalculator();

app.get("/",function(req, res){
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
})

app.post("/",function(req, res){
    var weight = parseFloat(req.body.weight);
    var height = parseFloat(req.body.height);
    if (weight <= 0 || height <= 0) {
        return res.send(`
            <div style="text-align: center; font-family: Arial;">
                <h1 style="color: red;">Invalid Input!</h1>
                <p>Please enter positive numbers for weight and height.</p>
                <a href="/">Go Back</a>
            </div>
        `);
    }

    const bmi = bmiCal.calculateBMI(weight, height);
    const category = bmiCal.getCategory(bmi);
    const color = bmiCal.getColor(category);
    const encodedColor = encodeURIComponent(color);


    res.redirect(`/result?bmi=${bmi}&cat=${category}&col=${encodedColor}`);
})

app.get("/result", function(req, res) {
    res.sendFile(path.join(__dirname, 'views', 'result.html'));
});

app.listen(PORT, function(){
    console.log("Server running on http://localhost:3000");
});