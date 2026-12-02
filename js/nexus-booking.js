document.addEventListener('DOMContentLoaded', function () {
    var form = document.querySelector('.booking');
    if (!form) return;

    var guestButton = form.querySelector('#guests');
    var guestPanel = form.querySelector('#bookingDropdown');
    var adults = form.querySelector('#adults');
    var children = form.querySelector('#children');

    function setGuestPanel(open) {
        guestPanel.classList.toggle('show', open);
        guestButton.setAttribute('aria-expanded', String(open));
    }
    function updateGuests() {
        var adultCount = Number(adults.value);
        var childCount = Number(children.value);
        guestButton.textContent = adultCount + (adultCount === 1 ? ' adulto' : ' adultos') +
            (childCount ? ', ' + childCount + (childCount === 1 ? ' niño' : ' niños') : '');
    }
    guestButton.addEventListener('click', function () {
        setGuestPanel(guestButton.getAttribute('aria-expanded') !== 'true');
    });
    guestPanel.addEventListener('click', function (event) {
        if (event.target.closest('.qty-changer')) updateGuests();
    });
    document.addEventListener('click', function (event) {
        if (!event.target.closest('.booking_group-wrapper--guests')) setGuestPanel(false);
    });
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && guestButton.getAttribute('aria-expanded') === 'true') {
            setGuestPanel(false);
            guestButton.focus();
        }
    });
    updateGuests();
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        setGuestPanel(false);
        var checkIn = form.querySelector('#checkIn').value;
        var checkOut = form.querySelector('#checkOut').value;
        var notice = form.querySelector('.booking-notice');
        var datePattern = /^(\d{2})\.(\d{2})\.(\d{4})$/;
        function readDate(value) {
            var parts = value.match(datePattern);
            if (!parts) return null;
            var date = new Date(Number(parts[3]), Number(parts[1]) - 1, Number(parts[2]));
            return date.getFullYear() === Number(parts[3]) && date.getMonth() === Number(parts[1]) - 1 && date.getDate() === Number(parts[2]) ? date : null;
        }
        function displayDate(date) {
            return String(date.getDate()).padStart(2, '0') + '/' + String(date.getMonth() + 1).padStart(2, '0') + '/' + date.getFullYear();
        }
        var arrival = readDate(checkIn);
        var departure = readDate(checkOut);
        if (!arrival || !departure || departure <= arrival) {
            notice.textContent = 'Selecciona una fecha de entrada y una de salida posterior.';
            return;
        }
        var room = form.querySelector('#roomType');
        var hotel = document.querySelector('.hero_main-title').textContent.trim();
        var message = 'Hola, quisiera consultar la disponibilidad:\n' +
            'Hotel: ' + hotel + '\n' +
            'Entrada: ' + displayDate(arrival) + '\n' +
            'Salida: ' + displayDate(departure) + '\n' +
            'Huéspedes: ' + guestButton.textContent + '\n' +
            'Habitación: ' + room.options[room.selectedIndex].text;
        notice.textContent = '';
        window.location.href = 'https://wa.me/59177526512?text=' + encodeURIComponent(message);
    });
});
