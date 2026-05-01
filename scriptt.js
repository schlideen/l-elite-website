document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. نظام التبديل التلقائي (Theme Switcher) ---
    const now = new Date(); // الحصول على الوقت الحالي
    const hour = now.getHours(); // تحديد الساعة الآن
    const themeLink = document.getElementById('theme-css'); // الوصول لملف الـ CSS المرتبط بالـ ID

    // تحديد حالة الصباح (من 9 صباحاً حتى قبل 3 عصراً)
    let isMorning = (hour >= 9 && hour < 15);

    if (isMorning) {
        themeLink.href = 'morning.css'; // تحميل التصميم الفاتح
    } else {
        themeLink.href = 'evening.css'; // تحميل التصميم الغامق
    }


    // --- 2. نظام القائمة الجانبية للموبايل (Side Menu) ---
    const menuBtn = document.querySelector('#mobile-menu'); // تحديد زرار الثلاث شرط (Hamburger)
    const navList = document.querySelector('nav ul'); // تحديد قائمة الروابط

    // التأكد من وجود العناصر في الصفحة قبل إضافة الحدث (لتجنب الأخطاء)
    if (menuBtn && navList) {
        menuBtn.addEventListener('click', function() {
            // إضافة أو إزالة كلاس (active) لإظهار وإخفاء القائمة في الموبايل
            navList.classList.toggle('active'); 
            
            // إضافة أو إزالة كلاس (is-active) لعمل أنيميشن للزرار نفسه (يتحول لـ X)
            menuBtn.classList.toggle('is-active');
            
            console.log("تم تغيير حالة المنيو الجانبي"); 
        });
    }


    // --- 3. محتوى قائمة الطعام الديناميكي (Menu Content) ---
    // الكود ده بيشتغل فقط لو إنت واقف في صفحة المنيو (لو الـ ID موجود)
    const menuContent = document.getElementById('menu-content');
    if (menuContent) {
        if (isMorning) {
            // محتوى الفطار
            menuContent.innerHTML = `
                <h2>قائمة الإفطار</h2>
                <ul>
                    <li>بيض مع خبز - 10 جنيه</li>
                    <li>فول مدمس - 8 جنيه</li>
                    <li>قهوة - 5 جنيه</li>
                </ul>
            `;
        } else {
            // محتوى الغداء والعشاء
            menuContent.innerHTML = `
                <h2>قائمة الغداء والعشاء</h2>
                <h3>الغداء</h3>
                <ul>
                    <li>كشري - 15 جنيه</li>
                    <li>ملوخية - 20 جنيه</li>
                </ul>
                <h3>العشاء</h3>
                <ul>
                    <li>مشاوي - 30 جنيه</li>
                    <li>سمك - 25 جنيه</li>
                </ul>
            `;
        }
    }
});