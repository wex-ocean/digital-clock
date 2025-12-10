        function updateClock() {
            const now = new Date();

            let hours = now.getHours();
            const minutes = now.getMinutes();
            const seconds = now.getSeconds();
            
            const period = hours >= 12 ? 'PM' : 'AM';
            
            hours = hours % 12;
            hours = hours ? hours : 12; 
            
            const hoursStr = String(hours).padStart(2, '0');
            const minutesStr = String(minutes).padStart(2, '0');
            const secondsStr = String(seconds).padStart(2, '0');

            document.getElementById('hours').textContent = hoursStr;
            document.getElementById('minutes').textContent = minutesStr;
            document.getElementById('seconds').textContent = secondsStr;
            document.getElementById('period').textContent = period;
            
            const options = { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            };
            const dateStr = now.toLocaleDateString('en-US', options);
            document.getElementById('date').textContent = dateStr;
        }

        updateClock();
        
        setInterval(updateClock, 1000);

        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'characterData' || mutation.type === 'childList') {
                    const target = mutation.target.nodeType === 3 
                        ? mutation.target.parentElement 
                        : mutation.target;
                    
                    if (target.classList.contains('time-value') || 
                        target.classList.contains('period-value')) {
                        target.style.transform = 'scale(1.05)';
                        setTimeout(() => {
                            target.style.transform = 'scale(1)';
                        }, 200);
                    }
                }
            });
        });

        ['hours', 'minutes', 'seconds', 'period'].forEach(id => {
            const element = document.getElementById(id);
            observer.observe(element, { 
                characterData: true, 
                childList: true, 
                subtree: true 
            });
        });
