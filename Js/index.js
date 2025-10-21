 document.addEventListener('DOMContentLoaded', () => {
            const timeElement = document.querySelector('[data-testid="test-user-time"]');
            const avatarElement = document.querySelector('[data-testid="test-user-avatar"]');
            const uploadInput = document.getElementById('avatar-upload');

            // Set and update time every second
            const updateTime = () => {
                timeElement.textContent = Date.now();
            };
            updateTime();
            setInterval(updateTime, 1000);

            // Handle avatar upload
            uploadInput.addEventListener('change', (event) => {
                const file = event.target.files[0];
                if (file) {
                    const imageUrl = URL.createObjectURL(file);
                    avatarElement.src = imageUrl;
                }
            });
        });
