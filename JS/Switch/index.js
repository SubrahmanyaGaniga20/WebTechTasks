let amount=1000;
let finalamount;
let today=new Date().getDay();
switch(today){
    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
        finalamount=amount-(amount*0.10);
        console.log(`discount applied(weeksdays)10%`);
        break;
    case 0:
    case 6:
        finalamount=amount;
        console.log("No discoount on weekends...");
        break;
}
console.log(`original Amount: ${amount}`);
console.log(`Final Amount : ${finalamount}`);
