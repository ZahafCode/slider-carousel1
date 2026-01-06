const thumbs = document.querySelectorAll('.thumb li');
const infoSliders = document.querySelectorAll('.info-slider');
const imgSliders = document.querySelectorAll('.img-slider');

let index = 0;
let interval;

/* تحديث السلايدر */
function updateSlider(i) {
    index = i;

    infoSliders.forEach(slider => {
        slider.style.transform = `translateY(${index * -100}%)`;
    });

    imgSliders.forEach(slider => {
        slider.style.transform = `translateY(${index * -100}%)`;
    });

    thumbs.forEach(t => t.classList.remove('active'));
    thumbs[index].classList.add('active');
}

/* عند الضغط على thumbnail */
thumbs.forEach((thumb, i) => {
    thumb.addEventListener('click', () => {
        stopAutoPlay();
        updateSlider(i);
    });
});

/* تشغيل تلقائي */
function startAutoPlay() {
    interval = setInterval(() => {
        index = (index + 1) % thumbs.length;
        updateSlider(index);
    }, 4000); // 4 ثواني
}

/* إيقاف التشغيل التلقائي */
function stopAutoPlay() {
    clearInterval(interval);
}

/* تشغيل عند تحميل الصفحة */
startAutoPlay();
