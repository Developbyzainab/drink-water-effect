const smallCups = document.querySelectorAll('.cup-small')
const liters = document.getElementById('liters')
const percentage = document.getElementById('percentage')
const remained = document.getElementById('remained')

updateBigCup()

smallCups.forEach((cup, index) => {
    cup.addEventListener('click' , () => HighlightCups(index))
})

function HighlightCups(index) {
    if(smallCups[index].classList.contains('full') &&
!smallCups[index].nextElementSibling.classList.contains('full')){
    index--
}
   smallCups.forEach((cup, index2) => {
    if (index2 <= index) {
        cup.classList.add('full')
    } else{
        cup.classList.remove('full')
    }
   })

   updateBigCup()
}

function updateBigCup() {
    const fullCups = document.querySelectorAll('.cup-small.full').length
    const totalCups = smallCups.length
    if(fullCups === 0) {
        console.log(fullCups)
        percentage.style.visibility = 'hidden'
        percentage.style.height = 0
    }else{
         percentage.style.visibility = 'visible'
        percentage.style.height = `${fullCups / totalCups * 330}px`
         percentage.innerText = `${fullCups / totalCups * 100}px`
    }
}