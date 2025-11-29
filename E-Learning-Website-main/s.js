document.getElementById("about").addEventListener("click",function(){
    document.getElementById("us").scrollIntoView({behavio:"smooth"});
});
document.getElementById("blog").addEventListener("click",function(){
    document.getElementById("Instructor").scrollIntoView({behavio:"smooth"});
});
document.getElementById("contact").addEventListener("click",function(){
    document.getElementById("cont").scrollIntoView({behavio:"smooth"});
});
document.getElementById("home").addEventListener("click",function(){
    document.getElementById("all").scrollIntoView({behavio:"smooth"});
});
document.getElementById('syllabus').addEventListener('click' ,function(event){
    event.preventDefault();
    window.location.href='https://drive.google.com/file/d/1Xo2yHdhRteS5WTfHob330BDpV3jmSrPe/view?usp=drive_link';
})
document.getElementById('paper').addEventListener('click' ,function(event){
    event.preventDefault();
    window.location.href='modelque.html';
})
document.getElementById('notes').addEventListener('click' ,function(event){
    event.preventDefault();
    window.location.href='notes.html';
})

// Function to check if the element is in the viewport
document.getElementById('classes').addEventListener('click' ,function(event){
    event.preventDefault();
    window.location.href='onlinevideo.html';
})

document.getElementById('about').addEventListener('click' ,function(event){
    event.preventDefault();
    window.location.href='about.html';
})
document.getElementById('blog').addEventListener('click' ,function(event){
    event.preventDefault();
    window.location.href='instructor.html';
})
document.getElementById('cource').addEventListener('click' ,function(event){
    event.preventDefault();
    window.location.href='cource.html';
})
document.getElementById('cource').addEventListener('click' ,function(event){
    event.preventDefault();
    window.location.href='cource.html';
})
document.getElementById('contact').addEventListener('click' ,function(event){
    event.preventDefault();
    window.location.href='contact.html';
})
document.getElementById('av').addEventListener('click' ,function(event){
    event.preventDefault();
    window.location.href='register.html';
})
document.getElementById('apply').addEventListener('click' ,function(event){
    event.preventDefault();
    window.location.href='register.html';
})
document.getElementById('java').addEventListener('click' ,function(event){
    event.preventDefault();
    window.location.href='java.html';
})