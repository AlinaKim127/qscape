// Меню (Бургер)
function toggleMenu() {
    const menu = document.getElementById('mobileMenu');
    const overlay = document.getElementById('menuOverlay');
    const btn = document.querySelector('.burger-btn');
    const body = document.body;

    if(menu && overlay && btn) {
        menu.classList.toggle('active');
        overlay.classList.toggle('active');
        btn.classList.toggle('active');
        body.classList.toggle('modal-open');
    }
}

// Модальное окно
function openModal() {
    const modal = document.getElementById('modalOverlay');
    if(modal) {
        document.body.classList.add('modal-open');
        modal.classList.add('active');
    }
}

function closeModal() {
    const modal = document.getElementById('modalOverlay');
    if(modal) {
        document.body.classList.remove('modal-open');
        modal.classList.remove('active');
    }
}

const overlay = document.getElementById('modalOverlay');
if(overlay) {
    overlay.addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });
}

// Инициализация карты (только если есть блок #yandex-map)
if (document.getElementById('yandex-map')) {
    ymaps.ready(init);
    function init(){
        // Координаты Ковалихинской 72Б: 56.321473, 44.030786
        var myMap = new ymaps.Map("yandex-map", {
            center: [56.321473, 44.030786],
            zoom: 17,
            controls: ['zoomControl', 'fullscreenControl']
        });

        var myPlacemark = new ymaps.Placemark([56.321473, 44.030786], {
            balloonContentHeader: 'QScape',
            balloonContentBody: 'г. Нижний Новгород, ул. Ковалихинская, д. 72Б',
            balloonContentFooter: 'Веб-разработка и дизайн',
            hintContent: 'Мы здесь!'
        }, {
            preset: 'islands#icon',
            iconColor: '#5EBEB8' // Фирменный цвет
        });

        myMap.geoObjects.add(myPlacemark);
        myMap.behaviors.disable('scrollZoom');
    }
}