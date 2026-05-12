
console.log("GRID_CORE Sistemi Aktif: Sinyal alınıyor...");
function filterNews(category) {
    const posts = document.querySelectorAll('.post');
    const buttons = document.querySelectorAll('.filter-btn');

    // Aktif buton görseli
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if(btn.innerText.toLowerCase().includes(category) || (category === 'all' && btn.innerText === 'HEPSİ')) {
            btn.classList.add('active');
        }
    });

    // Haberleri filtrele
    posts.forEach(post => {
        if (category === 'all') {
            post.style.display = 'block';
        } else {
            if (post.classList.contains(category)) {
                post.style.display = 'block';
            } else {
                post.style.display = 'none';
            }
        }
    });
}

// Haberlere tıklama efekti (Demo)
function openPost() {
    alert("Haber detay sayfası yükleniyor... [DATA_STREAM_START]");
}