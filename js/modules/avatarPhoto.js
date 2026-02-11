export function initializeAvatarPhoto() {
    const frame = document.querySelector('.image-frame');
    if (!frame) return;
    const img = frame.querySelector('.avatar-photo');
    const fallback = frame.querySelector('.avatar-large');
    if (!img) return;
    const hideFallback = () => {
        if (fallback) fallback.style.display = 'none';
    };
    if (img.complete && img.naturalWidth > 0) {
        hideFallback();
    } else {
        img.addEventListener('load', hideFallback);
        img.addEventListener('error', () => {
            if (fallback) fallback.style.display = 'flex';
        });
    }
}
