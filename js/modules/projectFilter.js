export function initializeProjectFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projects = document.querySelectorAll('.project-card');
    const projectGrid = document.getElementById('projectGrid');
    
    if (!filterBtns.length || !projects.length || !projectGrid) return; // Exit if elements not found

    // Set initial state
    projects.forEach((p, index) => {
        p.style.opacity = '0';
        p.style.transform = 'translateY(30px) scale(0.9)';
        p.style.transition = 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
        p.style.transitionDelay = `${index * 100}ms`;
    });
    
    // Trigger initial animation
    setTimeout(() => {
        projects.forEach(p => {
            p.style.opacity = '1';
            p.style.transform = 'translateY(0) scale(1)';
        });
    }, 300);

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state dengan animasi
            filterBtns.forEach(b => {
                b.classList.remove('active');
                b.style.transform = 'scale(1)';
            });
            btn.classList.add('active');
            btn.style.transform = 'scale(1.05)';
            
            const filter = btn.getAttribute('data-filter');
            let visibleCount = 0;
            
            projects.forEach((p, index) => {
                const category = p.getAttribute('data-category');
                const shouldShow = filter === 'all' || category === filter;
                
                if (shouldShow) {
                    p.style.display = 'block';
                    // Staggered entrance
                    setTimeout(() => {
                        p.style.opacity = '1';
                        p.style.transform = 'translateY(0) scale(1)';
                        p.style.filter = 'blur(0)';
                    }, visibleCount * 80);
                    visibleCount++;
                } else {
                    p.style.opacity = '0';
                    p.style.transform = 'translateY(20px) scale(0.9)';
                    p.style.filter = 'blur(4px)';
                    setTimeout(() => { 
                        p.style.display = 'none'; 
                    }, 400);
                }
            });
            
            // Update grid layout if no projects found
            updateGridLayout(visibleCount, projectGrid);
        });
    });
    
    function updateGridLayout(count, grid) {
        // Remove existing "no-projects" message if any
        const existingNoProjects = grid.querySelector('.no-projects');
        if (existingNoProjects) existingNoProjects.remove();

        if (count === 0) {
            const noProjectsDiv = document.createElement('div');
            noProjectsDiv.className = 'no-projects';
            noProjectsDiv.style.cssText = 'grid-column: 1/-1; text-align: center; padding: 60px; color: var(--text-dim);';
            noProjectsDiv.innerHTML = '<i data-lucide="search-x" style="width: 48px; height: 48px; margin-bottom: 16px; opacity: 0.5;"></i><p>No projects found in this category.</p>';
            grid.appendChild(noProjectsDiv);
            if (window.lucide) {
                window.lucide.createIcons(); // Re-render lucide icons if available
            }
        }
    }
}
