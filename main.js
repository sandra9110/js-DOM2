

const changeText = () => {

    if (document.querySelector('#myheader').innerText != 'Auto cars') {
        document.querySelector('#myheader').innerText = 'Auto cars';
        document.querySelector('#name').value = '';
        document.querySelector('#email').value = '';



        document.querySelector('#myheader').style.background = 'aqua'

    } else {
        document.querySelector('#myheader').innerText = 'Auto Car Dealer';
        document.querySelector('#name').value = 'something else';
        document.querySelector('#email').value = 'another email';


        document.querySelector('#myheader').style.background = 'pink';
    }

}


console.log(document.querySelector('#myheader').className);






document.querySelector('#myheader').addEventListener('click', (event)=>{
          changeText()
})

document.querySelector('.darkmode').addEventListener('click', (event)=>{
    document.querySelector('body').classList.add('bg-dark');
})


document.querySelector('.container').addEventListener('click', (event)=>{
    document.querySelector('body').classList.remove('bg-dark');
})


const name = document.querySelector('#name');
const email = document.querySelector('#email');
const password = document.querySelector('#password');


const validateInput = ()=>{
    if(document.querySelector('#name').value.length <6 || document.querySelector('#email').value.length <6 || document.querySelector('#password').value.length <6){
        document.querySelector('.btn').style.background = 'red';
        document.querySelector('.msg').innerText = 'Invalid Characters';

        document.querySelector('.btn').setAttribute('disabled', '')
    }else{
        document.querySelector('.btn').style.background = 'blue';
        document.querySelector('.msg').innerText = '';

        document.querySelector('.btn').removeAttribute('disabled');
    }
}

name.addEventListener('input', (e)=>{
    validateInput();

});

email.addEventListener('input', (e)=>{
    validateInput();
});

password.addEventListener('input', (e)=>{
    validateInput();
});










// document.addEventListener('DOMContentLoaded', () => {

//     const name = document.querySelector('#name');
//     const email = document.querySelector('#email');
//     const btn = document.querySelector('.btn');
//     const msg = document.querySelector('.msg');
//     const form = document.querySelector('#my-form');

//     const validate = () => {
//         if (name.value.length < 6 || email.value.length < 6) {
//             btn.style.background = 'red';
//             msg.innerText = 'Invalid characters';
//             btn.setAttribute('disabled', '');
//         } else {
//             btn.style.background = 'blue';
//             msg.innerText = '';
//             btn.removeAttribute('disabled');
//         }
//     };

//     name.addEventListener('input', () => {
//         console.log('Typing name...');
//         validate();
//     });

//     email.addEventListener('input', () => {
//         console.log('Typing email...');
//         validate();
//     });

//     form.addEventListener('submit', (e) => {
//         e.preventDefault();
//     });

// });



// const name = document.querySelector('#name');
// const email = document.querySelector('#email');


// const validate = () => {
//     const nameInput = document.querySelector('#name');
//     const emailInput = document.querySelector('#email');
//     const btn = document.querySelector('.btn');
//     const msg = document.querySelector('.msg');

//     if (nameInput.value.length < 6 || emailInput.value.length < 6) {
//         btn.style.background = 'red';
//         msg.innerText = 'Invalid characters';

// document.querySelector('.btn').setAttribute('disabled', '')

//     } else {
//         btn.style.background = 'blue';
//         msg.innerText = '';
//     }
//     document.querySelector('#my-form').addEventListener('submit', (e) => {
//     e.preventDefault();

//     document.querySelector('.btn').setAttribute('disabled');


// });
// }

// name.addEventListener('input', (e)=>{
//     console.log('Typing name...');
// });

// email.addEventListener('input', (e)=>{
//     console.log('Typing name....');
// });

// document.querySelector('.adduser').addEventListener('click',(e)=>{
//     document.querySelector('.btn').style.background = 'blue';
// });


const btn = document.querySelector('.btn');
btn.addEventListener('click', (e)=>{
    e.preventDefault();
    console.log('buttom clicked');    

console.log(e.target.value);
});

     

