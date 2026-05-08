const link = document.createElement('a');
link.textContent = 'МИДиС';    
const universityUrl = 'https://midis.ru/';  
link.href = universityUrl;
link.target = '_blank';
link.addEventListener('click', function(event) {
console.log(universityUrl);
});
const container = document.getElementById('link-container');
container.appendChild(link);

link.style.display = 'inline-block';
link.style.padding = '12px 24px';
link.style.fontSize = '20px';
link.style.fontWeight = 'bold';
link.style.textDecoration = 'none';
link.style.color = '#2c3e50';
link.style.backgroundColor = '#ecf0f1';
link.style.borderRadius = '30px';
link.style.border = '2px solid transparent';
link.style.transition = 'all 0.3s ease';  
 link.style.cursor = 'pointer';
 link.style.fontFamily = 'Arial, sans-serif';

link.addEventListener('mouseenter', function() {
link.style.backgroundColor = '#e74c3c';
link.style.color = 'white';
link.style.transform = 'scale(1.05)';
link.style.boxShadow = '0 8px 20px rgba(231, 76, 60, 0.4)';
link.style.border = '2px solid #c0392b';
link.style.borderRadius = '20px';
link.style.letterSpacing = '2px';
});
        
link.addEventListener('mouseleave', function() {
    link.style.backgroundColor = '#ecf0f1';
    link.style.color = '#2c3e50';
    link.style.transform = 'scale(1)';
    link.style.boxShadow = 'none';
    link.style.border = '2px solid transparent';
    link.style.borderRadius = '30px';
    link.style.letterSpacing = 'normal';
});