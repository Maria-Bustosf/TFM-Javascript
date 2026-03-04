
const carousel = document.getElementById('carousel-productos')
const cajas = document.querySelectorAll('.caja')
const prevBtn = document.getElementById('prev-btn')
const nextBtn = document.getElementById('next-btn')
const dotsContainer = document.getElementById('dots-container')

const content= ["A", "B", "C", "D","E", "F"]

const images = [
    '../assets/images/1.jpg',
    '../assets/images/2.jpg',
    '../assets/images/3.jpg',
    '../assets/images/4.jpg',
    '../assets/images/5.jpg',
    '../assets/images/6.jpg'
]

let currentIndex = 0

cajas.forEach((caja) =>{
    const img = document.createElement('img')
    img.alt = "carousel imagen"
    caja.appendChild(img)
})

images.forEach(() =>{
    const dot = document.createElement('div')
    dot.classList.add('dot', 'inactive')
    dotsContainer.appendChild(dot)
})

function updateCarousel(){
    const prevIndex = (currentIndex -1 + content.length) % content.length
    const nextIndex = (currentIndex + 1) % content.length
    cajas.forEach((caja, index) =>{
        const img = caja.querySelector('img')
        if(index===0){
            img.src = images[prevIndex]
        }else if (index ===1){
            img.src = images [currentIndex]
        }else if(index ===2){
            img.src = images[nextIndex]
        }
    })  
    
    const dots = document.querySelectorAll('.dot')
dots.forEach((dot,index)=>{
    if(index === currentIndex){
        dot.classList.add('active')
        dot.classList.remove('inactive')
    }else{
        dot.classList.remove('active')
        dot.classList.add('inactive')
    }
})


}

prevBtn.addEventListener('click',()=>{
    currentIndex = (currentIndex -1 + content.length)%content.length
    updateCarousel()
})

nextBtn.addEventListener('click', ()=>{
    currentIndex = (currentIndex + 1)% content.length
    updateCarousel()
})

updateCarousel()



cajas.forEach((caja, index) => {
    caja.addEventListener('click', () => {
        let programaIndex;
        
        if(index === 0){
            programaIndex = (currentIndex - 1 + images.length) % images.length;
        } else if(index === 1){
            programaIndex = currentIndex;
        } else if(index === 2){
            programaIndex = (currentIndex + 1) % images.length;
        }
        
        const target = document.getElementById(`programa-${programaIndex + 1}`)
        target.scrollIntoView({ behavior: 'smooth' })
    })
})