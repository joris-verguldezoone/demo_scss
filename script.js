const addBtn = document.querySelector('.add-btn');
const gridZone = document.querySelector('.col-container');

let compteur = 0;

addBtn.addEventListener('click', () => {
    const newCol = document.createElement('div');
    
    compteur = compteur + 1;
    console.log('yo')
    if (compteur > 12) {
        // compteur = 1;
        return
    }
    
    const currentSize = compteur;
    
    newCol.classList.add(`col-${currentSize}`);
    newCol.textContent = `Taille ${currentSize} (supprimer)`;

    newCol.addEventListener('click', () => {
        newCol.remove();
        compteur--;
    });

    gridZone.appendChild(newCol);
});
let total_col = 12;
let result = 0
let calc = 0

for(let i = 0; i<total_col; i++){
    calc = i/total_col

    console.log(calc)
    result = result + calc
}

console.log(result)
