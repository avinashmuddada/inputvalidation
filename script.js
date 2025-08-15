function validateMod(value){
    if(value.length>10)
    {
        /*Checks if the mobile number entered is longer than 10 characters
        nothing but Prevents the user from typing more than 10 digits*/
        alert("Mobile number sholud be of 10 digits")
        let num=document.getElementById('mob').value
        document.getElementById('mob').value=num.slice(0,10)
    }
    let last_digit=value.charAt(value.length-1)
    last_digit=parseInt(last_digit)
    /* Checks the last character typed is a digit between 0 to 9
    and prevents symbols,letters or spaces from being typed*/
    if(last_digit>=0 && last_digit<=9)
    {

    }
    else
    {
        alert("Mobile can only have digits b/w 0-9")
        let num=document.getElementById('mob').value
        document.getElementById('mob').value=num.slice(0,num.length-1)
    }
}