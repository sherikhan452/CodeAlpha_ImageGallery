
const images=
[
    "./images/PicOne.webp",
    "./images/PicTwo.webp",
    "./images/PicThree.webp",
    "./images/PicFour.webp",
    "./images/PicFive.webp"
];

currentIndex=0;

function OpenImage(index){
    
    document.getElementById("Image-Box").style.display="flex";
    document.getElementById("SlideImg").src=images[index];
}


function CloseImage(){
   
    document.getElementById("Image-Box").style.display="none";
    
}

                    
function NextImage(pointer){

   currentIndex+=pointer;

    if(currentIndex<0){
        currentIndex=images.length - 1;
    }
    if(currentIndex>=images.length){
        currentIndex=0;
    }

     document.getElementById("SlideImg").src = images[currentIndex];
   
}