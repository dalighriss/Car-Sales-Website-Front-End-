
document.addEventListener("DOMContentLoaded", function() {

    const tradeInButton = document.querySelector('.services-list button');

    
    tradeInButton.addEventListener('click', function() {
        
        const table = document.createElement('table');
        
        
        const photoRow = document.createElement('tr');
        const photoCell1 = document.createElement('td');
        const photoCell2 = document.createElement('td');
        const photoLabel = document.createTextNode('Upload Photo:');
        const photoInput = document.createElement('input');
        photoInput.setAttribute('type', 'file');
        photoCell1.appendChild(photoLabel);
        photoCell2.appendChild(photoInput);
        photoRow.appendChild(photoCell1);
        photoRow.appendChild(photoCell2);
        
        const ficheTechniqueRow = document.createElement('tr');
        const ficheCell1 = document.createElement('td');
        const ficheCell2 = document.createElement('td');
        const ficheLabel = document.createTextNode('Fiche Technique:');
        const ficheInput = document.createElement('textarea');
        ficheInput.setAttribute('rows', '4');
        ficheInput.setAttribute('cols', '50');
        ficheCell1.appendChild(ficheLabel);
        ficheCell2.appendChild(ficheInput);
        ficheTechniqueRow.appendChild(ficheCell1);
        ficheTechniqueRow.appendChild(ficheCell2);
        
        
        table.appendChild(photoRow);
        table.appendChild(ficheTechniqueRow);
        

        tradeInButton.parentNode.insertBefore(table, tradeInButton.nextSibling);
    });
});
$(document).ready(function() {
    $(".buy-btn").click(function() {
        alert("Congratulations! You've bought a Mercedes car.");
    });


        $(".logo img").hide().fadeIn(3000); 
        $(".car-details img").hide();

        
        $(".car-details img").fadeIn(5000) ;
          
        
    });





