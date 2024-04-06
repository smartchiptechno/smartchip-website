var templateParams = {
    name: 'James',
    notes: 'Check this out!'
};

emailjs.send('<YOUR SERVICE ID>','<YOUR TEMPLATE ID>', templateParams)
    .then(function(response) {
       console.log('SUCCESS!', response.status, response.text);
       document.querySelector('.sent-message').classList.add('d-block');
    }, function(err) {
       console.log('FAILED...', err);
    });