(() => {
  "use strict";

  const DB_KEY = "tablivision_demo_db_v2";
  const SESSION_KEY = "tablivision_demo_session_v2";
  const money = (value) => Number(value || 0).toLocaleString("fa-IR") + " تومان";
  const safe = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
  const page = (file) => (location.pathname.includes("/pages/") ? file : "pages/" + file);
  const home = () => (location.pathname.includes("/pages/") ? "../index.html" : "index.html");
  const now = () => new Date().toISOString();
  const clone = (value) => JSON.parse(JSON.stringify(value));

  const seed = {
    users: [
      { id: "admin-demo", name: "مدیر تبلیوژن", email: "admin@tablivision.ir", password: "admin123", role: "admin", courseIds: [], productIds: [], createdAt: now() },
      { id: "user-demo", name: "کاربر نمونه", email: "demo@tablivision.ir", password: "demo123", role: "user", courseIds: ["web-foundations"], productIds: [], createdAt: now() }
    ],
    courses: [
      { id: "web-foundations", title: "آموزش طراحی وب از صفر", category: "برنامه‌نویسی", format: "ویدیویی", price: 890000, oldPrice: 1190000, duration: "۶ ساعت و ۲۰ دقیقه", lessonsCount: 18, level: "مقدماتی", instructor: "تیم آموزشی تبلیوژن", featured: true, description: "در این دوره با ساختار صفحات وب، HTML و CSS آشنا می‌شوی و اولین وب‌سایت خودت را مرحله‌به‌مرحله می‌سازی.", imageUrl: "", videoUrl: "", lessons: [{title:"آشنایی با دنیای وب",duration:"۱۲ دقیقه"},{title:"ساختار HTML",duration:"۲۴ دقیقه"},{title:"استایل‌دهی با CSS",duration:"۳۱ دقیقه"},{title:"ساخت یک صفحه کامل",duration:"۴۲ دقیقه"}] },
      { id: "javascript-start", title: "جاوااسکریپت کاربردی", category: "برنامه‌نویسی", format: "ویدیویی", price: 1250000, oldPrice: 1490000, duration: "۸ ساعت", lessonsCount: 24, level: "متوسط", instructor: "تیم آموزشی تبلیوژن", featured: true, description: "مفاهیم اصلی JavaScript را با مثال‌های کاربردی یاد بگیر و صفحات وب تعاملی بساز.", imageUrl: "", videoUrl: "", lessons: [{title:"شروع JavaScript",duration:"۱۸ دقیقه"},{title:"متغیرها و داده‌ها",duration:"۲۶ دقیقه"},{title:"شرط‌ها و حلقه‌ها",duration:"۳۵ دقیقه"},{title:"کار با DOM",duration:"۴۰ دقیقه"}] },
      { id: "visual-design", title: "مبانی طراحی گرافیک", category: "طراحی", format: "ویدیویی", price: 740000, oldPrice: 0, duration: "۴ ساعت و ۱۰ دقیقه", lessonsCount: 12, level: "مقدماتی", instructor: "تیم آموزشی تبلیوژن", featured: true, description: "با اصول رنگ، ترکیب‌بندی، تایپوگرافی و طراحی بصری آشنا شو و نگاه دقیق‌تری به آثار گرافیکی پیدا کن.", imageUrl: "", videoUrl: "", lessons: [{title:"مبانی ترکیب‌بندی",duration:"۲۰ دقیقه"},{title:"شناخت رنگ",duration:"۲۸ دقیقه"},{title:"تایپوگرافی",duration:"۳۲ دقیقه"}] },
      { id: "learning-podcast", title: "پادکست مسیر یادگیری", category: "مهارت‌آموزی", format: "پادکست", price: 0, oldPrice: 0, duration: "۲۵ دقیقه", lessonsCount: 1, level: "همه سطوح", instructor: "تیم آموزشی تبلیوژن", featured: false, description: "یک محتوای شنیداری نمونه درباره ساخت عادت‌های یادگیری و ادامه دادن مسیر.", imageUrl: "", audioUrl: "", lessons: [{title:"چطور یادگیری را به عادت تبدیل کنیم؟",duration:"۲۵ دقیقه",audioUrl:""}] }
    ],
    products: [
      { id: "design-kit", title: "بسته ابزار شروع طراحی", category: "فایل آموزشی", price: 185000, description: "مجموعه‌ای نمونه از چک‌لیست‌ها و فایل‌های کمکی برای شروع یک پروژه طراحی.", imageUrl: "", featured: true },
      { id: "web-workbook", title: "دفترچه تمرین طراحی وب", category: "جزوه و تمرین", price: 125000, description: "تمرین‌های مرحله‌ای برای مرور مفاهیم پایه HTML و CSS.", imageUrl: "", featured: true }
    ],
    posts: [
      { id: "learning-path", title: "چطور مسیر یادگیری برنامه‌نویسی را انتخاب کنیم؟", category: "یادگیری", date: "۱۴۰۵/۱۰/۱۲", excerpt: "برای شروع لازم نیست همه چیز را از قبل بدانی؛ انتخاب یک مسیر روشن می‌تواند شروع را ساده‌تر کند.", body: "یادگیری یک مهارت تازه با انتخاب یک مسیر روشن ساده‌تر می‌شود. ابتدا مشخص کن به ساخت چه چیزی علاقه داری، سپس ابزارهای لازم را به ترتیب یاد بگیر.\n\nبهتر است به‌جای پریدن بین موضوعات مختلف، یک پروژه کوچک انتخاب کنی و آموخته‌هایت را در آن به کار ببری.\n\nتمرین منظم، مرور و ساخت پروژه‌های کوچک به تو کمک می‌کند پیشرفتت را ببینی.", imageUrl: "" },
      { id: "design-basics", title: "سه اصل ساده برای طراحی بهتر", category: "طراحی", date: "۱۴۰۵/۱۰/۰۸", excerpt: "ترکیب‌بندی، فاصله‌گذاری و انتخاب رنگ از پایه‌هایی هستند که در هر طراحی به چشم می‌آیند.", body: "طراحی خوب همیشه به عناصر زیاد نیاز ندارد. گاهی نظم، فاصله‌گذاری درست و یک انتخاب رنگ سنجیده نتیجه‌ای حرفه‌ای‌تر ایجاد می‌کند.\n\nدر شروع، از تعداد محدودی رنگ استفاده کن، فاصله‌های عناصر را هماهنگ نگه دار و برای تیترها و متن‌ها سلسله‌مراتب مشخص بساز.", imageUrl: "" },
      { id: "practice", title: "چرا تمرین کردن از تماشا کردن مهم‌تر است؟", category: "مهارت‌آموزی", date: "۱۴۰۵/۱۰/۰۲", excerpt: "تماشای آموزش نقطه شروع است؛ مهارت وقتی شکل می‌گیرد که خودت دست‌به‌کار شوی.", body: "دیدن آموزش می‌تواند ایده و مسیر بدهد، اما تجربه واقعی هنگام تمرین شکل می‌گیرد. بعد از هر بخش آموزشی، یک تمرین کوچک انجام بده و سعی کن بدون نگاه کردن به پاسخ، مسئله را حل کنی.\n\nاشتباه‌ها بخشی از فرآیند یادگیری هستند. آن‌ها را بررسی کن و راه‌حل را دوباره امتحان کن.", imageUrl: "" }
    ],
    orders: [],
    messages: []
  };

  function loadDB() {
    try {
      const stored = localStorage.getItem(DB_KEY);
      if (!stored) {
        localStorage.setItem(DB_KEY, JSON.stringify(seed));
        return clone(seed);
      }
      const parsed = JSON.parse(stored);
      for (const key of Object.keys(seed)) if (!Array.isArray(parsed[key])) parsed[key] = clone(seed[key]);
      return parsed;
    } catch (error) {
      console.warn("Tablivision demo storage reset:", error);
      localStorage.setItem(DB_KEY, JSON.stringify(seed));
      return clone(seed);
    }
  }
  let db = loadDB();
  const saveDB = () => localStorage.setItem(DB_KEY, JSON.stringify(db));
  const currentUser = () => {
    try {
      const id = localStorage.getItem(SESSION_KEY);
      return db.users.find((user) => user.id === id) || null;
    } catch { return null; }
  };
  const toast = (message) => {
    let node = document.querySelector(".toast");
    if (!node) {
      node = document.createElement("div");
      node.className = "toast";
      node.setAttribute("role", "status");
      document.body.appendChild(node);
    }
    node.textContent = message;
    node.classList.add("show");
    clearTimeout(window.__tablivisionToast);
    window.__tablivisionToast = setTimeout(() => node.classList.remove("show"), 3000);
  };
  const cover = (item, type) => item.imageUrl
    ? '<img src="' + safe(item.imageUrl) + '" alt="' + safe(item.title) + '" loading="lazy">'
    : '<div class="generated-cover ' + (type === "product" ? "cover-product" : "cover-course") + '"><span>' + (type === "product" ? "✳" : "▶") + '</span><small>' + safe(type === "product" ? "TABLIVISION STORE" : "TABLIVISION ACADEMY") + '</small></div>';

  function courseCard(course) {
    return '<article class="course-card">' +
      '<a class="course-cover" href="' + page("course.html?id=" + encodeURIComponent(course.id)) + '">' + cover(course, "course") + '<span class="cover-badge">' + safe(course.format || "دوره آموزشی") + '</span></a>' +
      '<div class="course-card-body"><div class="card-meta"><span>' + safe(course.category) + '</span><span>' + safe(course.level || "همه سطوح") + '</span></div>' +
      '<h3><a href="' + page("course.html?id=" + encodeURIComponent(course.id)) + '">' + safe(course.title) + '</a></h3><p>' + safe(course.description) + '</p>' +
      '<div class="course-card-foot"><span class="course-duration">◷ ' + safe(course.duration || "آموزش") + '</span><strong>' + (Number(course.price) ? money(course.price) : "رایگان") + '</strong></div>' +
      '<a class="card-link" href="' + page("course.html?id=" + encodeURIComponent(course.id)) + '">مشاهده دوره <b>←</b></a></div></article>';
  }
  function productCard(product) {
    return '<article class="course-card product-card"><div class="course-cover">' + cover(product, "product") + '<span class="cover-badge">محصول آموزشی</span></div>' +
      '<div class="course-card-body"><div class="card-meta"><span>' + safe(product.category || "محصول") + '</span><span>دانلودی</span></div>' +
      '<h3>' + safe(product.title) + '</h3><p>' + safe(product.description) + '</p><div class="course-card-foot"><span class="course-duration">فایل دیجیتال</span><strong>' + money(product.price) + '</strong></div>' +
      '<button class="card-link purchase-product" type="button" data-product-id="' + safe(product.id) + '">تهیه محصول <b>←</b></button></div></article>';
  }
  function postCard(post) {
    return '<article class="post-card"><a class="post-cover" href="' + page("article.html?id=" + encodeURIComponent(post.id)) + '">' + cover(post, "product") + '</a>' +
      '<div class="post-body"><div class="card-meta"><span>' + safe(post.category || "مطالب") + '</span><span>' + safe(post.date || "") + '</span></div>' +
      '<h3><a href="' + page("article.html?id=" + encodeURIComponent(post.id)) + '">' + safe(post.title) + '</a></h3><p>' + safe(post.excerpt) + '</p>' +
      '<a class="card-link" href="' + page("article.html?id=" + encodeURIComponent(post.id)) + '">ادامه مطلب <b>←</b></a></div></article>';
  }
  function renderHeaderState() {
    const user = currentUser();
    document.querySelectorAll(".header-action").forEach((link) => {
      if (!user) { link.href = page("login.html"); link.innerHTML = 'ورود / ثبت‌نام <span aria-hidden="true">←</span>'; }
      else if (user.role === "admin") { link.href = page("admin.html"); link.innerHTML = 'پنل مدیریت <span aria-hidden="true">←</span>'; }
      else { link.href = page("my-courses.html"); link.innerHTML = safe(user.name.split(" ")[0]) + ' <span aria-hidden="true">←</span>'; }
    });
    document.querySelectorAll("[data-logout]").forEach((button) => button.addEventListener("click", () => {
      localStorage.removeItem(SESSION_KEY);
      location.href = home();
    }));
  }
  function renderHome() {
    const heroFeature = document.querySelector("#hero-course-feature");
    if (heroFeature) {
      const course = db.courses.find((item) => item.featured) || db.courses[0];
      heroFeature.innerHTML = course
        ? '<a class="hero-course-link" href="' + page("course.html?id=" + encodeURIComponent(course.id)) + '"><span class="hero-course-thumb">▶</span><span class="hero-course-info"><small>پیشنهاد برای شروع</small><b>' + safe(course.title) + '</b><em>' + safe(course.category) + ' · ' + safe(course.duration || "آموزش") + '</em><strong>' + (Number(course.price) ? money(course.price) : "رایگان") + '</strong></span><span class="hero-course-arrow">←</span></a>'
        : '<div class="hero-course-placeholder">هنوز دوره‌ای اضافه نشده است.</div>';
    }
    const featured = document.querySelector("#home-featured");
    if (featured) featured.innerHTML = db.courses.filter((item) => item.featured).slice(0, 3).map(courseCard).join("");
    const products = document.querySelector("#home-products");
    if (products) products.innerHTML = db.products.slice(0, 2).map(productCard).join("");
    const posts = document.querySelector("#home-articles");
    if (posts) posts.innerHTML = db.posts.slice(0, 3).map(postCard).join("");
  }
  function renderCatalog() {
    const grid = document.querySelector("#catalog-grid");
    if (!grid) return;
    const search = document.querySelector("#catalog-search");
    const buttons = [...document.querySelectorAll("[data-filter]")];
    let filter = "all";
    const draw = () => {
      const query = (search?.value || "").trim().toLocaleLowerCase("fa");
      const courses = db.courses.filter((item) => (filter === "all" || filter === "courses") && (item.title + item.category + item.description).toLocaleLowerCase("fa").includes(query));
      const products = db.products.filter((item) => (filter === "all" || filter === "products") && (item.title + item.category + item.description).toLocaleLowerCase("fa").includes(query));
      const output = [...courses.map(courseCard), ...products.map(productCard)];
      grid.innerHTML = output.length ? output.join("") : '<div class="empty-state"><span>⌕</span><h3>چیزی پیدا نشد</h3><p>عبارت جست‌وجو یا دسته‌بندی را تغییر بده.</p></div>';
      const count = document.querySelector("#catalog-count");
      if (count) count.textContent = (courses.length + products.length).toLocaleString("fa-IR") + " مورد";
    };
    buttons.forEach((button) => button.addEventListener("click", () => {
      filter = button.dataset.filter;
      buttons.forEach((item) => item.classList.toggle("active", item === button));
      draw();
    }));
    search?.addEventListener("input", draw);
    draw();
  }
  function purchase(kind, id) {
    const user = currentUser();
    if (!user) {
      location.href = page("login.html?next=" + encodeURIComponent(location.href));
      return;
    }
    if (user.role === "admin") { toast("برای تست خرید، ابتدا با حساب کاربری عادی وارد شو."); return; }
    const item = kind === "course" ? db.courses.find((x) => x.id === id) : db.products.find((x) => x.id === id);
    if (!item) return;
    const listKey = kind === "course" ? "courseIds" : "productIds";
    user[listKey] = Array.isArray(user[listKey]) ? user[listKey] : [];
    if (user[listKey].includes(id)) {
      toast("این مورد قبلاً به حساب تو اضافه شده است.");
      if (kind === "course") location.href = page("player.html?id=" + encodeURIComponent(id));
      return;
    }
    user[listKey].push(id);
    db.orders.unshift({ id: "ORD-" + Date.now(), userId: user.id, userName: user.name, itemId: id, itemTitle: item.title, kind, amount: Number(item.price || 0), status: "آزمایشی", createdAt: now() });
    saveDB();
    toast("خرید آزمایشی ثبت شد؛ پرداخت واقعی انجام نشده است.");
    if (kind === "course") setTimeout(() => location.href = page("player.html?id=" + encodeURIComponent(id)), 650);
    else setTimeout(() => location.href = page("my-courses.html"), 650);
  }
  function renderCourseDetail() {
    const root = document.querySelector("#course-detail");
    if (!root) return;
    const id = new URLSearchParams(location.search).get("id") || db.courses[0]?.id;
    const course = db.courses.find((item) => item.id === id);
    if (!course) { root.innerHTML = '<div class="empty-state"><h2>دوره پیدا نشد</h2><a class="button button-primary" href="' + page("products.html") + '">بازگشت به دوره‌ها</a></div>'; return; }
    const user = currentUser();
    const owned = !!user?.courseIds?.includes(course.id);
    root.innerHTML = '<section class="course-detail-hero"><div class="course-detail-copy"><div class="breadcrumb"><a href="' + home() + '">خانه</a><span>‹</span><a href="' + page("products.html") + '">دوره‌ها</a><span>‹</span><span>' + safe(course.title) + '</span></div>' +
      '<span class="eyebrow">' + safe(course.category) + ' · ' + safe(course.level) + '</span><h1>' + safe(course.title) + '</h1><p>' + safe(course.description) + '</p>' +
      '<div class="detail-facts"><span>◷ ' + safe(course.duration) + '</span><span>▤ ' + Number(course.lessonsCount || course.lessons?.length || 0).toLocaleString("fa-IR") + ' درس</span><span>♙ ' + safe(course.instructor) + '</span></div>' +
      '<div class="detail-buy"><div><strong>' + (Number(course.price) ? money(course.price) : "رایگان") + '</strong>' + (course.oldPrice ? '<del>' + money(course.oldPrice) + '</del>' : '') + '</div>' +
      (owned ? '<a class="button button-primary" href="' + page("player.html?id=" + encodeURIComponent(course.id)) + '">ادامه آموزش <span>←</span></a>' : '<button class="button button-primary" type="button" data-buy-course="' + safe(course.id) + '">ثبت خرید آزمایشی <span>←</span></button>') +
      '</div><small class="demo-disclaimer">در نسخه نمایشی هیچ پرداخت واقعی انجام نمی‌شود.</small></div><div class="course-detail-cover">' + cover(course, "course") + '<span class="cover-play">▶</span></div></section>' +
      '<section class="course-detail-lower"><div class="course-about"><h2>درباره این دوره</h2><p>' + safe(course.description) + '</p><h2>سرفصل‌های آموزشی</h2><div class="lesson-list">' + (course.lessons || []).map((lesson, index) => '<div class="lesson-row"><span class="lesson-number">' + (index + 1).toLocaleString("fa-IR") + '</span><span>' + safe(lesson.title) + '</span><small>' + safe(lesson.duration || "درس آموزشی") + '</small></div>').join("") + '</div></div>' +
      '<aside class="course-side-card"><span class="eyebrow">مشخصات دوره</span><h3>آنچه دریافت می‌کنی</h3><p>دسترسی به محتوای آموزشی و سرفصل‌های دوره پس از ثبت خرید آزمایشی.</p><ul><li>محتوای آموزشی مرحله‌ای</li><li>دسترسی از پنل کاربری</li><li>پیگیری پیشرفت یادگیری</li></ul><a class="text-link" href="' + page("contact.html") + '">پرسشی داری؟ با ما تماس بگیر</a></aside></section>';
  }
  function renderMyCourses() {
    const root = document.querySelector("#my-courses-list");
    if (!root) return;
    const user = currentUser();
    const welcome = document.querySelector("#dashboard-welcome");
    if (!user) {
      if (welcome) welcome.innerHTML = '<span class="eyebrow">فضای شخصی تبلیوژن</span><h1>برای دیدن آموزش‌هایت وارد شو.</h1><p>با ورود به حساب کاربری، دوره‌هایی که تهیه کرده‌ای اینجا نمایش داده می‌شوند.</p><a class="button button-primary" href="' + page("login.html") + '">ورود به حساب <span>←</span></a>';
      root.innerHTML = '<div class="empty-state"><span>♙</span><h3>هنوز وارد حساب نشده‌ای</h3><p>بعد از ورود، آموزش‌های تو اینجا نمایش داده می‌شوند.</p><a class="button button-soft" href="' + page("register.html") + '">ساخت حساب کاربری</a></div>';
      return;
    }
    if (welcome) welcome.innerHTML = '<span class="eyebrow">فضای شخصی تبلیوژن</span><h1>سلام ' + safe(user.name) + '، خوش برگشتی!</h1><p>از همین‌جا می‌توانی یادگیری را ادامه بدهی و سفارش‌هایت را ببینی.</p><button class="mini-action" type="button" data-logout>خروج از حساب</button>';
    const owned = db.courses.filter((item) => (user.courseIds || []).includes(item.id));
    const ownedProducts = db.products.filter((item) => (user.productIds || []).includes(item.id));
    root.innerHTML = '<div class="dashboard-summary"><div><span>دوره‌های من</span><strong>' + owned.length.toLocaleString("fa-IR") + '</strong></div><div><span>محصولات من</span><strong>' + ownedProducts.length.toLocaleString("fa-IR") + '</strong></div><div><span>عضویت از</span><strong>' + new Date(user.createdAt || now()).toLocaleDateString("fa-IR") + '</strong></div></div>' +
      '<div class="dashboard-section-title"><h2>دوره‌های من</h2><a href="' + page("products.html") + '">مشاهده همه دوره‌ها ←</a></div>' +
      (owned.length ? '<div class="course-grid">' + owned.map((course) => '<article class="course-card">' + '<a class="course-cover" href="' + page("player.html?id=" + encodeURIComponent(course.id)) + '">' + cover(course, "course") + '</a><div class="course-card-body"><div class="card-meta"><span>' + safe(course.category) + '</span><span>' + safe(course.level) + '</span></div><h3>' + safe(course.title) + '</h3><p>' + safe(course.description) + '</p><a class="button button-primary button-block" href="' + page("player.html?id=" + encodeURIComponent(course.id)) + '">شروع / ادامه آموزش <span>←</span></a></div></article>').join("") + '</div>' : '<div class="empty-state compact"><span>▤</span><h3>هنوز دوره‌ای تهیه نکرده‌ای.</h3><p>از میان دوره‌های آموزشی، اولین مسیرت را انتخاب کن.</p><a class="button button-primary" href="' + page("products.html") + '">مشاهده دوره‌ها</a></div>') +
      '<div class="dashboard-section-title"><h2>محصولات تهیه‌شده</h2></div>' +
      (ownedProducts.length ? '<div class="simple-list">' + ownedProducts.map((item) => '<div class="simple-list-row"><span class="simple-list-icon">✳</span><b>' + safe(item.title) + '</b><span>' + money(item.price) + '</span></div>').join("") + '</div>' : '<p class="muted-note">هنوز محصولی تهیه نکرده‌ای.</p>') +
      '<div class="dashboard-section-title"><h2>سفارش‌های اخیر</h2></div>' +
      (db.orders.filter((order) => order.userId === user.id).length ? '<div class="simple-list">' + db.orders.filter((order) => order.userId === user.id).map((order) => '<div class="simple-list-row"><span class="simple-list-icon">✓</span><b>' + safe(order.itemTitle) + '</b><span>' + safe(order.status) + ' · ' + money(order.amount) + '</span></div>').join("") + '</div>' : '<p class="muted-note">هنوز سفارشی ثبت نشده است.</p>');
  }
  function renderPlayer() {
    const root = document.querySelector("#player-app");
    if (!root) return;
    const user = currentUser();
    const id = new URLSearchParams(location.search).get("id");
    const course = db.courses.find((item) => item.id === id);
    if (!course) { root.innerHTML = '<div class="empty-state"><h2>محتوای آموزشی پیدا نشد.</h2><a class="button button-primary" href="' + page("products.html") + '">بازگشت</a></div>'; return; }
    if (!user || !(user.courseIds || []).includes(course.id)) {
      root.innerHTML = '<div class="empty-state"><span>🔒</span><h2>این آموزش در حساب تو فعال نیست.</h2><p>برای مشاهده محتوا، ابتدا وارد حساب شو و دوره را تهیه کن.</p><a class="button button-primary" href="' + page("course.html?id=" + encodeURIComponent(course.id)) + '">مشاهده دوره</a></div>'; return;
    }
    const lessons = course.lessons || [];
    const progress = user.progress || {};
    const completed = Array.isArray(progress[course.id]) ? progress[course.id] : [];
    const activeIndex = Math.min(Number(new URLSearchParams(location.search).get("lesson") || 0), Math.max(0, lessons.length - 1));
    const active = lessons[activeIndex] || {title:"محتوای آموزشی",duration:""};
    const video = active.videoUrl || course.videoUrl || active.audioUrl || course.audioUrl;
    const mediaPlayer = video ? (course.format === "پادکست" ? '<audio controls src="' + safe(video) + '"></audio>' : '<video controls playsinline src="' + safe(video) + '"></video>') : '<div class="video-placeholder"><span>' + (course.format === "پادکست" ? "♫" : "▶") + '</span><b>' + safe(active.title) + '</b><small>فایل ' + (course.format === "پادکست" ? "صوتی" : "ویدیویی") + ' این درس هنوز در نسخه نمایشی بارگذاری نشده است.</small></div>';
    root.innerHTML = '<div class="player-heading"><div><div class="breadcrumb"><a href="' + page("my-courses.html") + '">آموزش‌های من</a><span>‹</span><span>' + safe(course.title) + '</span></div><h1>' + safe(course.title) + '</h1></div><span class="progress-pill">' + completed.length.toLocaleString("fa-IR") + ' از ' + lessons.length.toLocaleString("fa-IR") + ' درس تکمیل شده</span></div>' +
      '<div class="player-layout"><section class="player-main"><div class="video-stage">' + mediaPlayer + '</div><div class="player-lesson-heading"><div><span class="eyebrow">درس ' + (activeIndex + 1).toLocaleString("fa-IR") + '</span><h2>' + safe(active.title) + '</h2></div><button class="button button-soft" type="button" data-complete-lesson="' + activeIndex + '">' + (completed.includes(activeIndex) ? "✓ تکمیل شده" : "علامت‌گذاری به‌عنوان تکمیل‌شده") + '</button></div><p class="muted-note">پس از دریافت ویدیوهای اصلی از مجموعه، لینک هر درس از پنل مدیریت ثبت می‌شود.</p></section>' +
      '<aside class="player-sidebar"><h3>سرفصل‌های دوره</h3><div class="player-progress"><span style="width:' + (lessons.length ? Math.round(completed.length / lessons.length * 100) : 0) + '%"></span></div><small>' + (lessons.length ? Math.round(completed.length / lessons.length * 100) : 0).toLocaleString("fa-IR") + '٪ پیشرفت</small>' +
      '<div class="player-lesson-list">' + lessons.map((lesson, index) => '<a class="player-lesson ' + (activeIndex === index ? "active" : "") + '" href="' + page("player.html?id=" + encodeURIComponent(course.id) + "&lesson=" + index) + '"><span class="player-lesson-check">' + (completed.includes(index) ? "✓" : (index + 1).toLocaleString("fa-IR")) + '</span><span><b>' + safe(lesson.title) + '</b><small>' + safe(lesson.duration || "") + '</small></span></a>').join("") + '</div></aside></div>';
  }
  function renderBlog() {
    const root = document.querySelector("#blog-grid");
    if (root) root.innerHTML = db.posts.length ? db.posts.map(postCard).join("") : '<div class="empty-state"><h3>هنوز مطلبی منتشر نشده.</h3></div>';
  }
  function renderArticle() {
    const root = document.querySelector("#article-detail");
    if (!root) return;
    const post = db.posts.find((item) => item.id === new URLSearchParams(location.search).get("id"));
    if (!post) { root.innerHTML = '<div class="empty-state"><h2>مطلب پیدا نشد.</h2><a class="button button-primary" href="' + page("blog.html") + '">بازگشت به مطالب</a></div>'; return; }
    root.innerHTML = '<div class="article-hero"><div class="breadcrumb"><a href="' + home() + '">خانه</a><span>‹</span><a href="' + page("blog.html") + '">مطالب</a><span>‹</span><span>' + safe(post.category) + '</span></div><span class="eyebrow">' + safe(post.category) + ' · ' + safe(post.date) + '</span><h1>' + safe(post.title) + '</h1><p>' + safe(post.excerpt) + '</p></div><div class="article-cover">' + cover(post, "product") + '</div><article class="article-body">' + safe(post.body || post.excerpt).split(/\n\s*\n/).map((part) => '<p>' + part.replace(/\n/g, "<br>") + '</p>').join("") + '</article>';
  }
  function renderContact() {
    const form = document.querySelector("#contact-form");
    if (!form) return;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const message = String(data.get("message") || "").trim();
      if (!name || !email || !message) { toast("لطفاً همه فیلدها را تکمیل کن."); return; }
      db.messages.unshift({ id: "MSG-" + Date.now(), name, email, message, createdAt: now(), status: "جدید" });
      saveDB(); form.reset(); toast("پیام در همین مرورگر ذخیره شد؛ ارسال آنلاین فعال نیست.");
    });
  }
  function renderLogin() {
    const form = document.querySelector("#login-form");
    if (!form) return;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = form.elements.email.value.trim().toLowerCase();
      const password = form.elements.password.value;
      const user = db.users.find((item) => item.email.toLowerCase() === email && item.password === password);
      const error = document.querySelector("#auth-error");
      if (!user) { if (error) error.textContent = "ایمیل یا رمز عبور درست نیست. حساب آزمایشی پایین صفحه را هم می‌توانی امتحان کنی."; return; }
      localStorage.setItem(SESSION_KEY, user.id);
      const next = new URLSearchParams(location.search).get("next");
      location.href = next && next.startsWith(location.origin) ? next : (user.role === "admin" ? page("admin.html") : page("my-courses.html"));
    });
  }
  function renderRegister() {
    const form = document.querySelector("#register-form");
    if (!form) return;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim().toLowerCase();
      const password = form.elements.password.value;
      const confirm = form.elements.confirm.value;
      const error = document.querySelector("#auth-error");
      if (password.length < 6) { error.textContent = "رمز عبور باید دست‌کم ۶ نویسه داشته باشد."; return; }
      if (password !== confirm) { error.textContent = "تکرار رمز عبور با رمز اصلی یکسان نیست."; return; }
      if (db.users.some((user) => user.email.toLowerCase() === email)) { error.textContent = "با این ایمیل قبلاً حساب ساخته شده است."; return; }
      const user = { id: "user-" + Date.now(), name, email, password, role: "user", courseIds: [], productIds: [], createdAt: now() };
      db.users.push(user); saveDB(); localStorage.setItem(SESSION_KEY, user.id); location.href = page("my-courses.html");
    });
  }

  let adminTab = "overview";
  let editingId = null;
  function adminTable(items, kind) {
    if (!items.length) return '<div class="empty-state compact"><p>هنوز موردی ثبت نشده است.</p></div>';
    return '<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>عنوان</th><th>دسته‌بندی</th><th>قیمت / تاریخ</th><th>عملیات</th></tr></thead><tbody>' + items.map((item) => '<tr><td><b>' + safe(item.title) + '</b></td><td>' + safe(item.category || "—") + '</td><td>' + (item.price !== undefined ? money(item.price) : safe(item.date || "—")) + '</td><td><button class="mini-action" type="button" data-edit="' + kind + '" data-id="' + safe(item.id) + '">ویرایش</button><button class="mini-action danger" type="button" data-delete="' + kind + '" data-id="' + safe(item.id) + '">حذف</button></td></tr>').join("") + '</tbody></table></div>';
  }
  function renderAdminContent() {
    const root = document.querySelector("#admin-content");
    if (!root) return;
    if (adminTab === "overview") {
      root.innerHTML = '<div class="admin-welcome"><span class="eyebrow">داشبورد مدیریت</span><h1>سلام مدیر، خوش آمدی.</h1><p>از اینجا می‌توانی محتوای نمایشی تبلیوژن را مدیریت کنی. تغییرات در مرورگر فعلی ذخیره می‌شوند.</p></div><div class="admin-stat-grid"><div><span>دوره‌ها</span><b>' + db.courses.length.toLocaleString("fa-IR") + '</b></div><div><span>محصولات</span><b>' + db.products.length.toLocaleString("fa-IR") + '</b></div><div><span>مطالب</span><b>' + db.posts.length.toLocaleString("fa-IR") + '</b></div><div><span>کاربران</span><b>' + db.users.length.toLocaleString("fa-IR") + '</b></div><div><span>سفارش‌ها</span><b>' + db.orders.length.toLocaleString("fa-IR") + '</b></div><div><span>پیام‌ها</span><b>' + db.messages.length.toLocaleString("fa-IR") + '</b></div></div><div class="admin-panel-card"><h2>آخرین سفارش‌ها</h2>' + (db.orders.length ? '<div class="simple-list">' + db.orders.slice(0, 5).map((order) => '<div class="simple-list-row"><b>' + safe(order.itemTitle) + '</b><span>' + safe(order.userName) + '</span><span>' + money(order.amount) + '</span></div>').join("") + '</div>' : '<p class="muted-note">هنوز سفارشی در نسخه نمایشی ثبت نشده است.</p>') + '</div>';
      return;
    }
    if (adminTab === "courses") {
      root.innerHTML = '<div class="admin-panel-card"><div class="admin-panel-heading"><div><span class="eyebrow">مدیریت آموزش‌ها</span><h2>' + (editingId ? "ویرایش دوره" : "افزودن دوره تازه") + '</h2></div><button class="mini-action" type="button" data-cancel-edit>پاک کردن فرم</button></div><form class="admin-form" id="admin-course-form"><input type="hidden" name="id" value="' + safe(editingId || "") + '"><label>عنوان دوره<input name="title" required placeholder="مثلاً آموزش طراحی وب"></label><label>دسته‌بندی<input name="category" required placeholder="برنامه‌نویسی"></label><label>قیمت (تومان)<input name="price" type="number" min="0" value="0" required></label><label>مدت دوره<input name="duration" placeholder="مثلاً ۵ ساعت"></label><label>سطح<select name="level"><option>مقدماتی</option><option>متوسط</option><option>پیشرفته</option><option>همه سطوح</option></select></label><label>نوع محتوا<select name="format"><option>ویدیویی</option><option>پادکست</option></select></label><label>لینک تصویر (اختیاری)<input name="imageUrl" type="url" placeholder="https://..."></label><label>بارگذاری تصویر از دستگاه<input name="imageFile" type="file" accept="image/*"></label><label class="span-all">توضیحات<textarea name="description" rows="3" required placeholder="توضیح کوتاه درباره دوره"></textarea></label><label class="span-all">سرفصل‌ها (هر درس در یک خط؛ عنوان | زمان | لینک رسانه)<textarea name="lessonsText" rows="5" placeholder="آشنایی با موضوع | ۱۲ دقیقه | https://...&#10;تمرین عملی | ۲۰ دقیقه | https://..."></textarea></label><label class="span-all">لینک ویدیو پیش‌فرض دوره (اختیاری)<input name="videoUrl" type="url" placeholder="https://..."></label><label class="span-all">لینک فایل صوتی پادکست (اختیاری)<input name="audioUrl" type="url" placeholder="https://..."></label><div class="span-all"><button class="button button-primary" type="submit">ذخیره دوره</button></div></form></div><div class="admin-panel-card"><div class="admin-panel-heading"><h2>فهرست دوره‌ها</h2><span class="soft-counter">' + db.courses.length.toLocaleString("fa-IR") + ' مورد</span></div>' + adminTable(db.courses, "courses") + '</div>';
      return;
    }
    if (adminTab === "products") {
      root.innerHTML = '<div class="admin-panel-card"><div class="admin-panel-heading"><div><span class="eyebrow">مدیریت فروشگاه</span><h2>' + (editingId ? "ویرایش محصول" : "افزودن محصول تازه") + '</h2></div><button class="mini-action" type="button" data-cancel-edit>پاک کردن فرم</button></div><form class="admin-form" id="admin-product-form"><input type="hidden" name="id" value="' + safe(editingId || "") + '"><label>عنوان محصول<input name="title" required></label><label>دسته‌بندی<input name="category" required placeholder="فایل آموزشی"></label><label>قیمت (تومان)<input name="price" type="number" min="0" value="0" required></label><label>لینک تصویر (اختیاری)<input name="imageUrl" type="url" placeholder="https://..."></label><label>بارگذاری تصویر از دستگاه<input name="imageFile" type="file" accept="image/*"></label><label class="span-all">توضیحات<textarea name="description" rows="3" required></textarea></label><div class="span-all"><button class="button button-primary" type="submit">ذخیره محصول</button></div></form></div><div class="admin-panel-card"><div class="admin-panel-heading"><h2>فهرست محصولات</h2><span class="soft-counter">' + db.products.length.toLocaleString("fa-IR") + ' مورد</span></div>' + adminTable(db.products, "products") + '</div>';
      return;
    }
    if (adminTab === "posts") {
      root.innerHTML = '<div class="admin-panel-card"><div class="admin-panel-heading"><div><span class="eyebrow">مدیریت محتوا</span><h2>' + (editingId ? "ویرایش مطلب" : "انتشار مطلب تازه") + '</h2></div><button class="mini-action" type="button" data-cancel-edit>پاک کردن فرم</button></div><form class="admin-form" id="admin-post-form"><input type="hidden" name="id" value="' + safe(editingId || "") + '"><label>عنوان مطلب<input name="title" required></label><label>دسته‌بندی<input name="category" required></label><label>تاریخ نمایش<input name="date" placeholder="۱۴۰۵/۱۰/۲۰"></label><label>لینک تصویر (اختیاری)<input name="imageUrl" type="url" placeholder="https://..."></label><label>بارگذاری تصویر از دستگاه<input name="imageFile" type="file" accept="image/*"></label><label class="span-all">خلاصه مطلب<input name="excerpt" required></label><label class="span-all">متن مطلب<textarea name="body" rows="6" required></textarea></label><div class="span-all"><button class="button button-primary" type="submit">ذخیره مطلب</button></div></form></div><div class="admin-panel-card"><div class="admin-panel-heading"><h2>مطالب منتشرشده</h2><span class="soft-counter">' + db.posts.length.toLocaleString("fa-IR") + ' مورد</span></div>' + adminTable(db.posts, "posts") + '</div>';
      return;
    }
    if (adminTab === "users") {
      root.innerHTML = '<div class="admin-panel-card"><div class="admin-panel-heading"><div><span class="eyebrow">اعضای سایت</span><h2>مدیریت کاربران</h2></div><span class="soft-counter">' + db.users.length.toLocaleString("fa-IR") + ' کاربر</span></div><div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>نام</th><th>ایمیل</th><th>نقش</th><th>عضویت</th><th>عملیات</th></tr></thead><tbody>' + db.users.map((user) => '<tr><td><b>' + safe(user.name) + '</b></td><td>' + safe(user.email) + '</td><td>' + (user.role === "admin" ? "مدیر" : "کاربر") + '</td><td>' + new Date(user.createdAt || now()).toLocaleDateString("fa-IR") + '</td><td>' + (user.role === "admin" ? "—" : '<button class="mini-action danger" type="button" data-delete-user="' + safe(user.id) + '">حذف کاربر</button>') + '</td></tr>').join("") + '</tbody></table></div><p class="muted-note">کاربران این نسخه فقط در مرورگر فعلی ثبت می‌شوند؛ برای مدیریت امن کاربران باید احراز هویت سروری راه‌اندازی شود.</p></div>';
      return;
    }
    if (adminTab === "orders") {
      root.innerHTML = '<div class="admin-panel-card"><div class="admin-panel-heading"><div><span class="eyebrow">گزارش خریدها</span><h2>سفارش‌ها</h2></div><span class="soft-counter">' + db.orders.length.toLocaleString("fa-IR") + ' سفارش</span></div>' + (db.orders.length ? '<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>محصول</th><th>خریدار</th><th>مبلغ</th><th>وضعیت</th></tr></thead><tbody>' + db.orders.map((order) => '<tr><td><b>' + safe(order.itemTitle) + '</b></td><td>' + safe(order.userName) + '</td><td>' + money(order.amount) + '</td><td><span class="status-demo">' + safe(order.status) + '</span></td></tr>').join("") + '</tbody></table></div>' : '<div class="empty-state compact"><h3>هنوز سفارشی ثبت نشده است.</h3><p>خریدهای آزمایشی کاربران اینجا نمایش داده می‌شود.</p></div>') + '<p class="muted-note">این سفارش‌ها پرداخت واقعی ندارند و فقط برای آزمایش جریان خرید ثبت شده‌اند.</p></div>';
      return;
    }
    if (adminTab === "messages") {
      root.innerHTML = '<div class="admin-panel-card"><div class="admin-panel-heading"><div><span class="eyebrow">ارتباط با کاربران</span><h2>پیام‌های دریافتی</h2></div><span class="soft-counter">' + db.messages.length.toLocaleString("fa-IR") + ' پیام</span></div>' + (db.messages.length ? db.messages.map((message) => '<article class="admin-message"><div><b>' + safe(message.name) + '</b><span>' + safe(message.email) + ' · ' + new Date(message.createdAt).toLocaleDateString("fa-IR") + '</span></div><p>' + safe(message.message) + '</p></article>').join("") : '<div class="empty-state compact"><h3>پیامی دریافت نشده است.</h3><p>پیام‌های فرم تماس همین مرورگر اینجا نشان داده می‌شوند.</p></div>') + '</div>';
    }
  }
  function renderAdmin() {
    const root = document.querySelector("#admin-root");
    if (!root) return;
    const user = currentUser();
    if (!user || user.role !== "admin") {
      root.innerHTML = '<div class="empty-state admin-denied"><span>♙</span><h1>ورود مدیر لازم است.</h1><p>برای استفاده از پنل مدیریت با حساب مدیر آزمایشی وارد شو.</p><a class="button button-primary" href="' + page("login.html") + '">رفتن به صفحه ورود</a></div>';
      return;
    }
    const tabs = [["overview","نمای کلی","▦"],["courses","دوره‌ها","▶"],["products","محصولات","✳"],["posts","مطالب","▤"],["users","کاربران","♙"],["orders","سفارش‌ها","▣"],["messages","پیام‌ها","✉"]];
    root.innerHTML = '<div class="admin-layout"><aside class="admin-sidebar"><div class="admin-side-brand"><span class="brand-mark">ت</span><div><b>تبلیوژن</b><small>مدیریت سایت</small></div></div><div class="admin-side-user"><span>م</span><div><b>' + safe(user.name) + '</b><small>مدیر سیستم</small></div></div><nav>' + tabs.map(([id,label,icon]) => '<button type="button" data-admin-tab="' + id + '" class="' + (adminTab === id ? "active" : "") + '"><span>' + icon + '</span>' + label + '</button>').join("") + '</nav><a class="admin-back-link" href="' + home() + '">← مشاهده وب‌سایت</a><button class="admin-logout" type="button" data-logout>خروج از حساب</button></aside><section class="admin-main"><div class="admin-topbar"><div><span>پنل مدیریت</span><b>' + safe(tabs.find((item) => item[0] === adminTab)?.[1] || "داشبورد") + '</b></div><span class="admin-demo-tag">حالت نمایشی</span></div><div id="admin-content"></div></section></div>';
    renderAdminContent();
  }
  function handleAdminActions(event) {
    const logout = event.target.closest("[data-logout]");
    if (logout) { localStorage.removeItem(SESSION_KEY); location.href = home(); return; }
    const tab = event.target.closest("[data-admin-tab]");
    if (tab) { adminTab = tab.dataset.adminTab; editingId = null; renderAdmin(); return; }
    if (event.target.closest("[data-cancel-edit]")) { editingId = null; renderAdminContent(); return; }
    const edit = event.target.closest("[data-edit]");
    if (edit) {
      const kind = edit.dataset.edit;
      const item = db[kind].find((entry) => entry.id === edit.dataset.id);
      if (!item) return;
      editingId = item.id; renderAdminContent();
      const form = document.querySelector("#admin-" + (kind === "courses" ? "course" : kind === "products" ? "product" : "post") + "-form");
      if (form) {
        for (const [key, value] of Object.entries(item)) if (form.elements[key] && typeof value !== "object") form.elements[key].value = value ?? "";
        if (kind === "courses" && form.elements.lessonsText) form.elements.lessonsText.value = (item.lessons || []).map((lesson) => [lesson.title, lesson.duration || "", lesson.videoUrl || lesson.audioUrl || ""].join(" | ")).join("\n");
      }
      return;
    }
    const del = event.target.closest("[data-delete]");
    if (del) {
      const kind = del.dataset.delete;
      const id = del.dataset.id;
      db[kind] = db[kind].filter((item) => item.id !== id);
      saveDB(); editingId = null; renderAdminContent(); toast("مورد حذف شد."); return;
    }
    const removeUser = event.target.closest("[data-delete-user]");
    if (removeUser) {
      const id = removeUser.dataset.deleteUser;
      db.users = db.users.filter((item) => item.id !== id);
      db.orders = db.orders.filter((item) => item.userId !== id);
      saveDB(); renderAdminContent(); toast("کاربر و سفارش‌های آزمایشی او حذف شدند."); return;
    }
    const complete = event.target.closest("[data-complete-lesson]");
    if (complete) {
      const user = currentUser(); const courseId = new URLSearchParams(location.search).get("id"); const index = Number(complete.dataset.completeLesson);
      user.progress = user.progress || {}; user.progress[courseId] = Array.isArray(user.progress[courseId]) ? user.progress[courseId] : [];
      if (!user.progress[courseId].includes(index)) user.progress[courseId].push(index);
      saveDB(); renderPlayer(); toast("پیشرفتت ذخیره شد.");
    }
    const buyCourse = event.target.closest("[data-buy-course]");
    if (buyCourse) purchase("course", buyCourse.dataset.buyCourse);
    const buyProduct = event.target.closest("[data-product-id]");
    if (buyProduct) purchase("product", buyProduct.dataset.productId);
  }
  function handleAdminForms(event) {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    const kind = form.id === "admin-course-form" ? "courses" : form.id === "admin-product-form" ? "products" : form.id === "admin-post-form" ? "posts" : null;
    if (!kind) return;
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form).entries());
    const id = values.id || (kind.slice(0, -1) + "-" + Date.now());
    let item;
    if (kind === "courses") {
      const rows = String(values.lessonsText || "").split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
      const lessons = rows.map((line) => {
        const [title, duration, mediaUrl] = line.split("|").map((part) => part.trim());
        const media = mediaUrl ? (values.format === "پادکست" ? { audioUrl: mediaUrl } : { videoUrl: mediaUrl }) : {};
        return { title, duration: duration || "", ...media };
      }).filter((lesson) => lesson.title);
      if (!lessons.length) lessons.push({ title: "درس اول", duration: "محتوا به‌زودی" });
      item = { id, title: values.title, category: values.category, price: Number(values.price), duration: values.duration || "مدت زمان اعلام نشده", level: values.level, description: values.description, imageUrl: values.imageUrl, videoUrl: values.videoUrl, audioUrl: values.audioUrl, format: values.format || "ویدیویی", instructor: "تیم آموزشی تبلیوژن", lessonsCount: lessons.length, lessons, featured: false };
    }
    if (kind === "products") item = { id, title: values.title, category: values.category, price: Number(values.price), description: values.description, imageUrl: values.imageUrl, featured: false };
    if (kind === "posts") item = { id, title: values.title, category: values.category, date: values.date || new Date().toLocaleDateString("fa-IR"), excerpt: values.excerpt, body: values.body, imageUrl: values.imageUrl };
    const index = db[kind].findIndex((entry) => entry.id === id);
    const imageFile = form.elements.imageFile?.files?.[0];
    const saveItem = () => {
      if (index >= 0) db[kind][index] = { ...db[kind][index], ...item };
      else db[kind].unshift(item);
      saveDB(); editingId = null; renderAdminContent(); toast("تغییرات ذخیره شد.");
    };
    if (imageFile) {
      if (!imageFile.type.startsWith("image/")) { toast("فایل انتخاب‌شده تصویر نیست."); return; }
      if (imageFile.size > 1024 * 1024) { toast("حجم تصویر باید کمتر از ۱ مگابایت باشد."); return; }
      const reader = new FileReader();
      reader.onload = () => { item.imageUrl = String(reader.result); saveItem(); };
      reader.onerror = () => toast("خواندن تصویر انجام نشد؛ دوباره امتحان کن.");
      reader.readAsDataURL(imageFile);
      return;
    }
    if (index >= 0 && !item.imageUrl) item.imageUrl = db[kind][index].imageUrl || "";
    saveItem();
  }

  document.addEventListener("click", handleAdminActions);
  document.addEventListener("submit", handleAdminForms);
  renderHeaderState();
  renderHome();
  renderCatalog();
  renderCourseDetail();
  renderMyCourses();
  renderPlayer();
  renderBlog();
  renderArticle();
  renderContact();
  renderLogin();
  renderRegister();
  renderAdmin();
})();