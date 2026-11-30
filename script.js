// skrypt rozmiarówki zeby sie dalo wybierac
const przyciski_rozmiarowe = document.querySelectorAll('.rozmiar');
const wyswietlacz_rozmiaru = document.querySelector('.wybrany_rozmiar>p>span');
przyciski_rozmiarowe.forEach(przycisk => {
    przycisk.addEventListener('click',function(){
        przyciski_rozmiarowe.forEach(inny_przycisk => {
            inny_przycisk.classList.remove('selected_rozmiar')
            inny_przycisk.classList.add('unselected_rozmiar')
        });
        przycisk.classList.remove('unselected_rozmiar')
        przycisk.classList.add('selected_rozmiar');
        wyswietlacz_rozmiaru.innerHTML = przycisk.value;
    });
});

//skrypt kolorowujacy bluzke
const dostepne_kolory = document.querySelectorAll('.kolor_class');
const obraz = document.querySelector('.obraz>img');
dostepne_kolory.forEach(dostepny_kolor => {
    dostepny_kolor.addEventListener('click',function(){
        wybrany_kolor = document.querySelector('input[name="kolor"]:checked').value;
        nazwa_pliku = wybrany_kolor+".png";
        obraz.setAttribute('src',nazwa_pliku);
    });
});

