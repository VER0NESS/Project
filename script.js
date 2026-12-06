'use strict'
const books = document.querySelectorAll('.book')
// console.log(books)
books[1].after(books[0])
books[0].after(books[4])
books[4].after(books[3])
books[5].after(books[2])

const adv = document.querySelectorAll('.adv')
// console.log(adv)
adv[0].replaceWith(null)

books[4].querySelector('a').textContent="Книга 3. this и Прототипы Объектов"

const book2=books[0].querySelectorAll('li')
const book5=books[5].querySelectorAll('li')
const book6=books[2].querySelectorAll('li')

// console.log(book2)
// console.log(book5)
book2[3].after(book2[6])
book2[6].after(book2[8])
book2[10].before(book2[2])

book5[1].after(book5[9])
book5[4].after(book5[2])
book5[7].after(book5[5])


const newLi = document.createElement('li')
newLi.textContent='Глава 8: За пределами ES6'
book6[8].after(newLi)
console.log(book6)