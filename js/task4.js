document.addEventListener('DOMContentLoaded', function() {
    const startButton = document.getElementById('startBtn');
    const balloonGroup = document.querySelector('.balloon-group');
    
startButton.addEventListener('click', function(event) {
    event.preventDefault();   
    balloonGroup.style.transition = 'transform 5s linear';
    balloonGroup.style.transform = 'translateY(-1300px)';
    });
});