const display_field = document.getElementById('display')
const but = document.getElementById('new')

 const quotes = [
  {
    text: 'early to bed early to rise'
  },
  {
    text: 'makes a man healthy wealthy and wise'
  },
  {
    text: 'exercise every day about 1 an hour'
  },
  {
    text:'neeraj is alwasy be a rich man'
  }
 ]

 but.addEventListener('click',()=>{
  const random_q = Math.floor(Math.random()*quotes.length)
  //rnadom quote object 
  const random_obj = quotes[random_q]
  //now update the page // here i use the .text for converting the object into text
  display_field.textContent = random_obj.text
 })