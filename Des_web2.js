// Navegação entre páginas
function navigate(sectionId) {
    const sections = document.querySelectorAll('.section');

    sections.forEach(sec => {
        sec.classList.remove('active');
    });

    document.getElementById(sectionId).classList.add('active');
}

// Pesquisa no Google
function searchGoogle(event) {
    event.preventDefault();

    let query = document.getElementById("searchInput").value;

    if (query.trim() !== "") {
        let url = "https://www.google.com/search?q=" + encodeURIComponent(query);
        window.open(url, "_blank");
    }
}