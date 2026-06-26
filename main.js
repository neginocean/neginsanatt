const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

hamburger.addEventListener("click", function () {
  menu.classList.toggle("active");
});

document.querySelectorAll(".btn").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    if (this.getAttribute("href").startsWith("#")) {
      e.preventDefault();

      document
        .querySelector(this.getAttribute("href"))
        .scrollIntoView({ behavior: "smooth" });
    }
  });
});

let tIndex = 0;
const tSlides = document.querySelectorAll(".t-slide");
const totalTSlides = tSlides.length;

function showReview(n) {
  // مدیریت چرخش اسلایدها
  if (n >= totalTSlides) tIndex = 0;
  else if (n < 0) tIndex = totalTSlides - 1;
  else tIndex = n;

  // کلاس اکتیو را از همه می‌گیرد
  tSlides.forEach((slide) => slide.classList.remove("active-t-slide"));

  // به اسلاید جدید می‌دهد
  tSlides[tIndex].classList.add("active-t-slide");
}

function nextReview() {
  showReview(tIndex + 1);
}

function prevReview() {
  showReview(tIndex - 1);
}

// تابع فرمت کردن قیمت (سه رقم سه رقم)
function formatPrice(input) {
  // حذف کاماها برای محاسبه
  let value = input.value.replace(/,/g, "");

  // اگر عدد نبود، خالی کن
  if (isNaN(value) || value === "") {
    value = "";
  }

  // فرمت کردن و نمایش دوباره
  input.value = Number(value).toLocaleString();
}

// تابع اصلی محاسبه سود
function calculateProfit() {
  // گرفتن مقادیر
  const cars = document.getElementById("carsInput").value;
  // حذف کاما از قیمت برای انجام ریاضیات
  const priceString = document
    .getElementById("priceInput")
    .value.replace(/,/g, "");
  const price = Number(priceString) || 0; // اگر خالی بود 0 بزار

  // بروزرسانی عدد کنار اسلایدر
  document.getElementById("carsDisplay").innerText = cars;

  // فرمول ریاضی
  const dailyIncome = cars * price;
  const monthlyIncome = dailyIncome * 26; // فرض بر 26 روز کاری

  // نمایش نتایج با فرمت 3 رقم
  document.getElementById("dailyResult").innerText =
    dailyIncome.toLocaleString();
  document.getElementById("monthlyResult").innerText =
    monthlyIncome.toLocaleString();
}

// اجرای اولیه برای اینکه اعداد صفر نباشند
window.onload = calculateProfit;



    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        question.addEventListener('click', () => {
            // بستن بقیه آیتم‌ها (اختیاری - اگر می‌خواهید فقط یکی باز بماند)
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-answer').style.maxHeight = null;
                }
            });

            // باز/بسته کردن آیتم فعلی
            item.classList.toggle('active');
            
            if (item.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + "px";
            } else {
                answer.style.maxHeight = null;
            }
        });
    });

    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide-img');
    const dots = document.querySelectorAll('.dot');
    const totalSlides = slides.length;
    let slideInterval;

    // تابع تعویض اسلاید
    function changeBannerSlide(index) {
        // حذف کلاس فعال از همه
        slides.forEach(slide => slide.classList.remove('active-img'));
        dots.forEach(dot => dot.classList.remove('active-dot'));

        // هندل کردن ایندکس (چرخش)
        if (index >= totalSlides) currentSlide = 0;
        else if (index < 0) currentSlide = totalSlides - 1;
        else currentSlide = index;

        // فعال کردن اسلاید جدید
        slides[currentSlide].classList.add('active-img');
        dots[currentSlide].classList.add('active-dot');
    }

    // شروع اتوماتیک
    function startAutoSlide() {
        slideInterval = setInterval(() => {
            changeBannerSlide(currentSlide + 1);
        }, 3000); // هر 3 ثانیه (3000 میلی ثانیه)
    }

    // تغییر دستی با کلیک روی نقاط
    function manualSlide(n) {
        clearInterval(slideInterval); // توقف تایمر موقع کلیک
        changeBannerSlide(n);
        startAutoSlide(); // شروع مجدد تایمر
    }

    // اجرا هنگام لود صفحه
    document.addEventListener('DOMContentLoaded', startAutoSlide);