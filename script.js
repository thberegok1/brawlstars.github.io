const form = document.getElementById('feedbackForm');

        form.addEventListener('submit', function(e) {
            e.preventDefault(); // Зупиняємо оновлення сторінки
            // Зчитуємо значення
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const msg = document.getElementById('message').value;
            // Виводимо в консоль (F12 у браузері)
            console.log("--- Нове повідомлення ---");
            console.log("Від кого:", name);
            console.log("Email:", email);
            console.log("Текст:", msg);
            console.log("-------------------------");
            alert('Готово! Відкрий консоль (F12), щоб побачити результат.');
            form.reset(); 
        });