
const validPin = 1234;
const transactionsData = [];

function getInputValueNumber (id){
    const inputFieldValueNumber = parseInt(document.getElementById(id).value);
    return inputFieldValueNumber;
}

function getInputValue (id){
    const inputFieldValue = document.getElementById(id).value;
    return inputFieldValue;
}
function getInnerText (id){
    const elementInnerText = parseInt(document.getElementById(id).innerText);
    return elementInnerText;
}

function setInnerText (value){
    const availableBalanceElement = document.getElementById('current-balance').innerText = value;
    return availableBalanceElement;
}

function handleToggle(id){
    const forms = document.getElementsByClassName('form')
    for(const form of forms){
        form.style.display = "none";
      }
   document.getElementById(id).style.display = 'block';
}

function handleBtnToggle (button){

     const formsBtn = document.getElementsByClassName('form-btn')
    for(const btn of formsBtn){
        btn.classList.remove('border-[#0874f2]', 'bg-[#0874f20d]');
        btn.classList.add('border-[#0808081a]')
    }
    document.getElementById(button).classList.remove('border-[#0808081a]')
    document.getElementById(button).classList.add('border-[#0874f2]', 'bg-[#0874f20d]')

}

// add money feature

document.getElementById("add-money")
.addEventListener('click', function(e){
    e.preventDefault();
    
    const bank = getInputValue('bank');
    const acccountNumber = getInputValue('account-number');
    const amount = getInputValueNumber('amount');
     if(amount<=0){
        alert('Invalid amount');
        return;
     }

    const pinNumber = getInputValueNumber('pin-number');
     const availableBalance = getInnerText('current-balance');

     if(acccountNumber.length< 11){
        alert('please provide valid account number')
        return;
     }
     if (pinNumber !== validPin){
        alert('please provide valid pin number')
        return;

     }

     const totalNewAvailableBalance = availableBalance + amount ;
     setInnerText(totalNewAvailableBalance);

     const data = {
        name: 'Add Money',
        date: new Date().toLocaleTimeString()
     }
     transactionsData.push(data)
console.log(transactionsData)
    
});

// cash-out feature
document.getElementById("withdraw-btn")
.addEventListener('click', function(e){
    e.preventDefault()
    const agentNumber = getInputValue('agent-number');

    const moneyWithdraw = getInputValueNumber('money-withdraw');
     const pin = getInputValueNumber('pin');
     const availableBalance = getInnerText('current-balance');
     if(moneyWithdraw<=0){
        alert('Invalid amount');
        return;
     }
     else if(moneyWithdraw > availableBalance){
        alert('Not Sufficent Balance')
        return;
     }

     if(agentNumber.length < 11){
        alert('please provide valid account number')
        return;
     }
     
     
     const totalNewAvailableBalance =
     availableBalance - moneyWithdraw;

     setInnerText(totalNewAvailableBalance);
    
     
     const data = {
        name: 'Cash Out Money',
        date: new Date().toLocaleTimeString()
     }
     transactionsData.push(data)
     console.log(transactionsData)
   
})

document.getElementById("transactions-btn")
.addEventListener('click', function(){


          const transactionsContainer = document.getElementById('transactions-container');
          transactionsContainer.innerText = "" ;

          for(const data of transactionsData){
            const div = document.createElement("div")
            div.innerHTML = ` 
            <div class="bg-white rounded-xl p-4 flex justify-between items-center mb-5">
        <div class="flex items-center">
          <div class="mr-5 p-3 rounded-full bg-[#f4f5f7]">
            <img src="./assets/wallet1.png" alt="">
          </div>
          <div>
            <h1 class="font-bold text-lg text-[#08080880] ">
            ${data.name} 
            </h1>
            <p class="text-[12px] text-[#08080880] ">
            ${data.date} 
            </p>
          </div>
      </div>
      <i class="fa-solid fa-ellipsis-vertical text-[#08080880] "></i>
      </div> `
            transactionsContainer.appendChild(div)

          }
});


// toggleing feature

document.getElementById('add-money-btn')
.addEventListener('click', function(){
    handleToggle('add-money-parent');
    handleBtnToggle('add-money-btn')
})

document.getElementById('cashout-btn')
.addEventListener('click', function(){
    handleToggle('cash-out-parent');
    handleBtnToggle('cashout-btn')
})
document.getElementById('transfer-money-btn')
.addEventListener('click', function(){
    handleToggle('transfer-money-parent');
    handleBtnToggle('transfer-money-btn')
})
document.getElementById('get-bonus-btn')
.addEventListener('click', function(){
    handleToggle('get-bonus-parent');
    handleBtnToggle('get-bonus-btn')
})
document.getElementById('pay-bill-btn')
.addEventListener('click', function(){
    handleToggle('pay-bill-parent');
    handleBtnToggle('pay-bill-btn')
})
document.getElementById('transactions-btn')
.addEventListener('click', function(){
    handleToggle('transactions-parent');
    handleBtnToggle('transactions-btn');
})

