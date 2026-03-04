const correctAnswers = ['a', 'b', 'b', 'a', 'a'];
const form = document.querySelector('.test-form');
const result = document.querySelector('.result')

form.addEventListener('submit', e => {
    e.preventDefault();

    let score = 0;
    const userAnswers = [form.q1.value, form.q2.value, form.q3.value, form.q4.value, form.q5.value];

    //right answers
    userAnswers.forEach((answer, index) => {
        if(answer === correctAnswers[index]){
            score += 20;
        }
    });

    //show results
    scrollTo(0,0);
  //  result.querySelector('span').textContent = `${score}%`;
   result.classList.remove('d-none');

   let output = 0;

   const timer = setInterval (() => {
    result.querySelector('span').textContent = `${output}%`;
    if(output === score) {
        clearInterval(timer);
    } else {
        output++;
    }
   }, 10);
});