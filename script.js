// let input = document.querySelector('#input')
// input.addEventListener('input', (e)=>{
//  console.log(e.target.value)
// })

// let myform = document.querySelector("#myform");

// myform.addEventListener("submit", (e) => {
//   e.preventDefault();
//   let input = Number(document.querySelector("#input").value);
//   console.log(typeof input);
// });

let formPage = document.querySelector(".form-page");

formPage.addEventListener("submit", (e) => {
  e.preventDefault();

  let height = Number(document.querySelector("#height").value) / 100;
  let weight = Number(document.querySelector("#weight").value);

  console.log(height, weight);

  let bmiVal = Number((weight / height ** 2).toFixed(2));
  console.log(bmiVal);

  let result = document.querySelector(".result");

  if (bmiVal < 18) {
    result.innerHTML = `BMI val:${bmiVal}! You are Under Weight`;
  } else if (bmiVal <= 24) {
    result.innerHTML = `BMI val: ${bmiVal}! You are Normal Weight`;
}
else if(bmiVal<=28){
    
    result.innerHTML = `BMI val: ${bmiVal}! You are Over Weight`;
}
else{
    
    result.innerHTML = `BMI val: ${bmiVal}! You are Obese`;
 }});








































// let formPage = document.querySelector(".form-page");

// formPage.addEventListener("submit", (e) => {
//   e.preventDefault();

//   let height = Number(document.querySelector("#height").value) / 100;
//   let weight = Number(document.querySelector("#weight").value);

//   console.log(height, weight);

//   let bmiVal = Number((weight / height ** 2).toFixed(2));
//   console.log(bmiVal);

//   let result = document.querySelector(".result");

//   if (bmiVal < 18) {
//     result.innerHTML = BMI val: ${bmiVal}! You are Under Weight;
//   } else if (bmiVal <= 24) {
//     result.innerHTML = BMI val: ${bmiVal}! You are Normal Weight;
// }
// else if(bmiVal<=28){
    
//     result.innerHTML = BMI val: ${bmiVal}! You are Over Weight;
// }
// else{
    
//     result.innerHTML = BMI val: ${bmiVal}! You are Obese;
//  }
// });