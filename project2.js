const form = document.querySelector('form')
form.addEventListener('submit', function(e){
    e.preventDefault();
    const height =parseInt(document.getElementById('height').value);
    const weight =parseInt(document.getElementById('weight').value);
    const results = document.getElementById('results');
    if(height ==='' || height< 0 || isNaN(height)){
        results.innerHTML = `please give a valid height ${height}`
    }
     else if(weight ==='' || weight< 0 || isNaN(weight)){
        results.innerHTML = `please give a valid weight ${weight}`
    }
    else{
      const bmi = (weight / ((height * height) / 10000)).toFixed(2);
    //   show the result 
    results.innerHTML =`<span>${bmi}</span>`
    
if(bmi<18.6){
    category="under weight"
}
else if(bmi>18.8 || bmi<24.9){
    category="normal range"
}
else{
    category="overweight"
}
results.innerHTML =`bmi ${bmi} (${category})`
}})
