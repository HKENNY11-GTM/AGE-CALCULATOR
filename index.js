let day= document.getElementById('day');        // this is for collecting the title for days
let dayx=document.getElementById('dayz');      // this is for collecting the input for the days
let month= document.getElementById('month');    //this is for collecting the title for the month
let monthz= document.getElementById('monthz');  //this is for collecting the input for the month
let year=  document.getElementById('year');     //this is for collecting the title for year
let yearz= document.getElementById('yearz');    //this is for collecting the input for the year 
let validdates=document.getElementById('validdate');  //this is the error message for the date
let validmonths=document.getElementById('validmonth'); //this is the error message for the month
let validyear=document.getElementById('validyear'); //this is the error message for the year 
let iconz=document.getElementById('iconzz');   //this is for collecting the icon 
let containers=document.getElementById('containers')  //this for collecting the container
let dashone=document.getElementById('dashone')  //this is for collecting the dot one 
let dashtwo=document.getElementById('dashtwo') //this is for collecting the dot two
let dashthree=document.getElementById('dashthree') // this is for collecting the dot three
iconz.onclick=function(){
    let dayz=Number(dayx.value);
    let mois=Number(monthz.value);
    let annes= Number(yearz.value);
   
    // this is to find the days

    if(dayz === ''){
      validdates.textContent='Must be a valid date';
      day.style.color='red';
      dayx.style.border = '1px solid red';
    }
    else if(dayz>=31){
        validdates.textContent='Enter the real date';
        day.style.color='red';
        dayx.style.border = '1px solid red';

    }
    else if(dayz===0) {
     validdates.textContent='Enter the real date';
     day.style.color='red';
     dayx.style.border = '1px solid red';

    }
    else{
        validdates.style.color='white'
        day.style.color='black'
        dayx.style.border='1px solid black'
        dayscalculation=`${dashthree}`

    }

    // this is to find months

    if(mois== ''){
        validmonth.textContent='Enter the real month';
        month.style.color='red'
        monthz.style.border='1px solid red'
    }
    else if(mois>12){
        validmonth.textContent='Enter the real Month';
        month.style.color='red';
        monthz.style.border = '1px solid red';

    }
    else if(mois===0){
        validmonth.textContent='Enter the real Month';
        month.style.color='red';
        monthz.style.border = '1px solid red';

    }
    else{
        validmonth.style.color='white'
        month.style.color='black';
        monthz.style.border='1px solid black'
        monthscalculation=`${dashtwo}`

    }

    // this is to find the year

    if(annes== ''){
        validyear.textContent='Enter the real year';
        year.style.color='red'
        yearz.style.border='1px solid red'
      
    }
    else if(annes>=2025){
        validyear.textContent='Enter the real year';
        year.style.color='red';
        yearz.style.border = '1px solid red';
        

    }
    else if(annes===0){
        validyear.textContent='Enter the real year';
        year.style.color='red';
        yearz.style.border = '1px solid red';

    }
    else{
        validyear.style.color='white';
        year.style.color='black';
        yearz.style.border='1px solid black'
        yearcalculation=`${dashone}`
    }

    //  to find the results
   // ---------- ONLY CALCULATE IF ALL ARE VALID ----------
    if (
        dayz > 0 && dayz <= 31 &&
        mois > 0 && mois <= 12 &&
        annes > 0 && annes < 2025
    ) {
        let dayscalculation = 31;
        let monthscalculation = 12;
        let yearcalculation = 2025;

        let jourscalculation = dayscalculation - dayz;
        let moiscalculation = monthscalculation - mois;
        let aneecalculation = yearcalculation - annes;

        // show results
        dashone.textContent = `${aneecalculation}`;
        dashtwo.textContent = `${moiscalculation}`;
        dashthree.textContent = `${jourscalculation}`;
    } 
    else {
        // clear results if invalid
        dashone.textContent = '--';
        dashtwo.textContent = '--';
        dashthree.textContent = '--';
    }
};
 


    

