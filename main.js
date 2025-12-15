
        // Get all buttons and items
        const buttons = document.querySelectorAll('button');
        const items = document.querySelectorAll('.item');
        
        // Add click event to each button
        buttons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons
                buttons.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked button
                button.classList.add('active');
                
                // Get filter value
                const filter = button.getAttribute('data-filter');
                
                // Show/hide items based on filter
                items.forEach(item => {
                    const category = item.getAttribute('data-category');
                    
                    if (filter === 'all' || filter === category) {
                        item.classList.remove('hidden');
                        item.style.opacity = '0';
                        setTimeout(() => {
                            item.style.opacity = '1';
                        }, 10);
                    } else {
                        item.classList.add('hidden');
                    }
                });
            });
        });
    