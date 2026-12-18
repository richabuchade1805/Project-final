let currentIndex=0;
const images=document.querySelectorAll('.carousel-image');
function showsSlide(index){
images .forEach((img,i)=>{

    img.classList.remove('active');
if (i===index){
img.classList.add('active');

}

});
}

function nextSlide(){
currentIndex=(currentIndex +1)% images.length;
showsSlide(currentIndex);
}
function prevSlide(){

currentIndex=(currentIndex - 1 + images.length)% images.length;
showsSlide(currentIndex);
}
//Add Event Listeners
document.querySelector('.next').addEventListener('click',nextSlide);
document.querySelector('.prev').addEventListener('click',prevSlide);

SetInterval(nextSlide, 2000 );
