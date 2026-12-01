document.addEventListener('DOMContentLoaded', () => {
    const galleryGrid = document.getElementById('gallery-grid');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const captionText = document.getElementById('caption');
    const closeBtn = document.querySelector('.close-lightbox');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');

    let currentImageIndex = 0;
    let galleryImages = [];

    // Close lightbox functions
    const closeLightbox = () => {
        lightbox.style.display = 'none';
    };

    closeBtn.addEventListener('click', closeLightbox);

    // Close on click outside image
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (lightbox.style.display === 'flex') {
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowLeft') {
                changeSlide(-1);
            } else if (e.key === 'ArrowRight') {
                changeSlide(1);
            }
        }
    });

    // Navigation function
    window.changeSlide = (n) => {
        showSlide(currentImageIndex += n);
    };

    const showSlide = (n) => {
        if (n >= galleryImages.length) { currentImageIndex = 0 }
        if (n < 0) { currentImageIndex = galleryImages.length - 1 }

        const image = galleryImages[currentImageIndex];
        const displayName = image.name || 'Imagem sem nome';
        const safeFilename = encodeURIComponent(image.filename);
        const imagePath = `fotos/${safeFilename}`;

        lightboxImg.src = imagePath;
        captionText.innerHTML = displayName;
    };

    // Expose changeSlide to global scope for HTML onclick
    window.changeSlide = (n) => {
        showSlide(currentImageIndex += n);
    };

    // Add event listeners for buttons directly (cleaner than onclick in HTML)
    prevBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent closing lightbox
        changeSlide(-1);
    });

    nextBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent closing lightbox
        changeSlide(1);
    });


    fetch('images.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Arquivo images.json não encontrado');
            }
            return response.json();
        })
        .then(images => {
            galleryImages = images; // Store images for navigation

            if (images.length === 0) {
                galleryGrid.innerHTML = `
                    <div class="loading-message">
                        <p>Nenhuma imagem encontrada.</p>
                        <small>Adicione imagens (.jpg, .png) na pasta e rode o script novamente.</small>
                    </div>
                `;
                return;
            }

            galleryGrid.innerHTML = ''; // Clear loading message

            images.forEach((image, index) => {
                const card = document.createElement('div');
                card.className = 'gallery-item';

                const displayName = image.name || 'Imagem sem nome';
                const safeFilename = encodeURIComponent(image.filename);
                const imagePath = `fotos/${safeFilename}`;

                // Only show image, no text
                card.innerHTML = `
                    <div class="image-container">
                        <img src="${imagePath}" alt="${displayName}" loading="lazy" onerror="this.onerror=null; this.src='https://via.placeholder.com/300?text=Erro+Imagem';">
                    </div>
                `;

                // Add click event to open lightbox
                card.addEventListener('click', () => {
                    currentImageIndex = index;
                    lightbox.style.display = 'flex';
                    showSlide(currentImageIndex);
                });

                galleryGrid.appendChild(card);
            });
        })
        .catch(error => {
            console.error('Erro detalhado:', error);
            galleryGrid.innerHTML = `
                <div class="loading-message" style="border-color: #ff6b6b; color: #ff6b6b;">
                    <h3>⚠️ Erro ao carregar a galeria</h3>
                    <p>${error.message}</p>
                    <div style="text-align: left; margin-top: 1rem; background: rgba(0,0,0,0.3); padding: 1rem; border-radius: 8px; font-family: monospace; font-size: 0.8rem;">
                        <strong>Dicas de Solução:</strong>
                        <ul style="margin-left: 1.5rem; margin-top: 0.5rem;">
                            <li>Se estiver rodando localmente (file://), você PRECISA usar um servidor local.</li>
                            <li>Verifique se o arquivo <code>images.json</code> existe.</li>
                            <li>Erro técnico: ${error.toString()}</li>
                        </ul>
                    </div>
                </div>
            `;
        });
});
