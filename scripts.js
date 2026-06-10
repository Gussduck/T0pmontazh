// ФУНКЦИЯ ДЛЯ ПЕРЕКЛЮЧЕНИЯ ТАБОВ ПОРТФОЛИО
function openTab(tabName, btn) {
    var i, tabcontent, tablinks;
    // Скрываем весь контент
    tabcontent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
        tabcontent[i].classList.remove('active');
    }
    // Убираем класс active у всех кнопок
    tablinks = document.getElementsByClassName("tab-btn");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(" active", "");
    }
    // Показываем нужный таб и делаем кнопку активной
    var el = document.getElementById(tabName);
    if (el) {
        el.style.display = "block";
        el.classList.add('active');
    }
    if (btn) btn.className += " active";
}

document.addEventListener('DOMContentLoaded', function() {
    // Сейчас форма отправки проекта перенаправляет на Google Forms или WhatsApp,
    // поэтому дополнительных обработчиков формы не требуется.

    // ==========================================
    // НОВЫЙ КОД: ЛОГИКА МОБИЛЬНОГО МЕНЮ (ГАМБУРГЕР)
    // ==========================================
    var hamburger = document.getElementById('hamburger');
    var navMenu = document.getElementById('nav-menu');

    if (hamburger && navMenu) {
        // Открытие/закрытие меню по клику на иконку
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Автоматическое закрытие меню при клике на номер телефона внутри него
        var navLinks = navMenu.querySelectorAll('a');
        for (var j = 0; j < navLinks.length; j++) {
            navLinks[j].addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        }
    }
});