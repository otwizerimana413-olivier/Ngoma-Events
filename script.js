// Footer video thumbnail click logic
document.addEventListener('DOMContentLoaded', function() {
    var thumb = document.getElementById('footerVideoThumb');
    var player = document.getElementById('footerVideoPlayer');
            if(thumb && player) {
                thumb.onclick = function() {
                    thumb.style.display = 'none';
                    player.style.display = 'block';
                    var vid = player.querySelector('video');
                    if(vid) {
                        vid.muted = true;
                        vid.autoplay = true;
                        vid.play();
                        vid.onplay = function() { vid.muted = false; };
                    }
                };
            }
});
function showPage(pageId) {
            // Hide all pages
            const pages = document.querySelectorAll('.page');
            pages.forEach(page => page.classList.remove('active'));
            
            // Show selected page
            document.getElementById(pageId).classList.add('active');
            
            // Update navigation
            const navLinks = document.querySelectorAll('.nav-links a');
            navLinks.forEach(link => link.classList.remove('active'));
            event.target.classList.add('active');
        }

        function handleSubmit(event) {
            event.preventDefault();
            
            // Get form data
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value,
                timestamp: new Date().toLocaleString('rw-RW', { 
                    timeZone: 'Africa/Kigali',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                })
            };

            // Save message to local storage
            let messages = JSON.parse(localStorage.getItem('ngomaMessages') || '[]');
            messages.unshift(formData); // Add to beginning of array
            localStorage.setItem('ngomaMessages', JSON.stringify(messages));

            // Send email to otwizerimana413@gmail.com
            sendEmailToAdmin(formData);

            // Show success message
            showSuccessMessage(`Murakoze ${formData.name}! Ubutumwa bwawe bwakiriwe neza kandi bwoherejwe kuri otwizerimana413@gmail.com. Tuzabana mugusubiza vuba! 🎉`);
            
            // Reset form
            event.target.reset();
        }

        function sendEmailToAdmin(formData) {
            // Simulate sending email to otwizerimana413@gmail.com
            const emailContent = {
                to: 'otwizerimana413@gmail.com',
                subject: `[Ngoma Events] Ubutumwa bushya bwa: ${formData.subject}`,
                body: `
                    Ubutumwa bushya bwakiriwe kuri Ngoma Events Website:
                    
                    AMAKURU Y'UWOHEREJE:
                    ================================
                    Izina: ${formData.name}
                    Email: ${formData.email}
                    Telefoni: ${formData.phone || 'Ntabwo yatanze'}
                    
                    INGINGO: ${formData.subject}
                    
                    UBUTUMWA:
                    ================================
                    ${formData.message}
                    
                    ================================
                    Bwakiriwe ku wa: ${formData.timestamp}
                    Website: www.ngomaevents.rw
                    
                    --
                    Ngoma Events - Amakuru n'Ibikorwa
                    Kigali, Rwanda
                `
            };
            
            console.log('📧 Email yoherejwe kuri otwizerimana413@gmail.com:', emailContent);
            
            // In production, you would use EmailJS or similar service:
            /*
            emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
                to_email: 'otwizerimana413@gmail.com',
                from_name: formData.name,
                from_email: formData.email,
                reply_to: formData.email,
                subject: formData.subject,
                message: formData.message,
                phone: formData.phone,
                timestamp: formData.timestamp
            }).then(function(response) {
                console.log('Email sent successfully!', response);
            }).catch(function(error) {
                console.error('Email sending failed!', error);
            });
            */
        }

        function subscribeNewsletter(event) {
            event.preventDefault();
            const email = document.getElementById('subscribeEmail').value;
            
            // Save subscription
            let subscribers = JSON.parse(localStorage.getItem('ngomaSubscribers') || '[]');
            
            // Check if already subscribed
            if (subscribers.find(sub => sub.email === email)) {
                showErrorMessage('Email iyi isanzwe yanditswe kuri newsletter!');
                return;
            }
            
            const subscription = {
                email: email,
                subscribeDate: new Date().toLocaleString('rw-RW'),
                isActive: true
            };
            
            subscribers.push(subscription);
            localStorage.setItem('ngomaSubscribers', JSON.stringify(subscribers));
            
            // Send confirmation email
            const confirmationEmail = {
                to: email,
                subject: '[Ngoma Events] Kwiyandikishiriza Newsletter - Byemejwe!',
                body: `
                    Murakoze kwiyandikishiriza Newsletter ya Ngoma Events!
                    
                    Mwabanje kubona amakuru mashya ya:
                    ✅ Ibikorwa bishya (Concerts, Sport, etc.)
                    ✅ Amakuru y'umuco
                    ✅ Offers na promotions
                    ✅ Ibindi byinshi!
                    
                    Murakaza neza mu muryango wa Ngoma Events! 🎉
                    
                    --
                    Ngoma Events Team
                    www.ngomaevents.rw
                `
            };
            
            // Also notify admin
            const adminNotification = {
                to: 'otwizerimana413@gmail.com',
                subject: '[Ngoma Events] Newsletter Subscription - New Subscriber',
                body: `
                    New newsletter subscription received:
                    
                    Email: ${email}
                    Date: ${subscription.subscribeDate}
                    
                    Total subscribers: ${subscribers.length}
                `
            };
            
            console.log('📧 Confirmation email:', confirmationEmail);
            console.log('📧 Admin notification:', adminNotification);
            
            showSuccessMessage('Murakoze! Mwiyandikishirije newsletter ya Ngoma Events. Muzabona amakuru mashya muri email yanyu! 📩');
            event.target.reset();
        }

        function showSuccessMessage(message) {
            const existingMessage = document.querySelector('.success-message');
            if (existingMessage) {
                existingMessage.remove();
            }
            
            const successDiv = document.createElement('div');
            successDiv.className = 'success-message';
            successDiv.textContent = message;
            
            const form = document.querySelector('.contact-form');
            form.insertBefore(successDiv, form.firstChild);
            
            setTimeout(() => {
                successDiv.remove();
            }, 5000);
        }

        function showErrorMessage(message) {
            const existingMessage = document.querySelector('.error-message');
            if (existingMessage) {
                existingMessage.remove();
            }
            
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.textContent = message;
            
            const form = document.querySelector('.contact-form');
            form.insertBefore(errorDiv, form.firstChild);
            
            setTimeout(() => {
                errorDiv.remove();
            }, 5000);
        }

        // Admin Registration and Login Functions
        function showRegisterForm() {
            document.getElementById('registrationSection').style.display = 'block';
            document.getElementById('loginSection').style.display = 'none';
        }

        function showLoginForm() {
            document.getElementById('registrationSection').style.display = 'none';
            document.getElementById('loginSection').style.display = 'block';
        }

        function adminRegister(event) {
            event.preventDefault();
            
            const fullName = document.getElementById('regFullName').value;
            const email = document.getElementById('regEmail').value;
            const phone = document.getElementById('regPhone').value;
            const username = document.getElementById('regUsername').value;
            const password = document.getElementById('regPassword').value;
            const confirmPassword = document.getElementById('regConfirmPassword').value;

            // Validation
            if (password !== confirmPassword) {
                showErrorMessage('Password na confirm password ntizihura!');
                return;
            }

            // Check if username already exists
            let admins = JSON.parse(localStorage.getItem('ngomaAdmins') || '[]');
            if (admins.find(admin => admin.username === username)) {
                showErrorMessage('Username isanzwe ikoreshwa! Hitamo indi.');
                return;
            }

            // Check if email already exists
            if (admins.find(admin => admin.email === email)) {
                showErrorMessage('Email isanzwe yanditswe! Hitamo indi.');
                return;
            }

            // Create new admin
            const newAdmin = {
                id: Date.now(),
                fullName: fullName,
                email: email,
                phone: phone,
                username: username,
                password: password, // In production, this should be hashed
                registrationDate: new Date().toLocaleDateString('rw-RW'),
                isActive: true
            };

            // Save to localStorage
            admins.push(newAdmin);
            localStorage.setItem('ngomaAdmins', JSON.stringify(admins));

            showSuccessMessage('Kwiyandikisha byagenze neza! Ubu ushobora kwinjira.');
            
            // Reset form and show login
            event.target.reset();
            setTimeout(() => {
                showLoginForm();
            }, 2000);
        }

        function adminLogin(event) {
            event.preventDefault();
            const username = document.getElementById('adminUsername').value;
            const password = document.getElementById('adminPassword').value;
            
            // Check registered admins
            let admins = JSON.parse(localStorage.getItem('ngomaAdmins') || '[]');
            const admin = admins.find(a => a.username === username && a.password === password);
            
            if (admin) {
                // Store current session
                localStorage.setItem('currentAdmin', JSON.stringify(admin));
                
                // Hide forms and show dashboard
                document.getElementById('registrationSection').style.display = 'none';
                document.getElementById('loginSection').style.display = 'none';
                document.getElementById('adminDashboard').style.display = 'block';
                
                // Update navigation
                const loginLink = document.getElementById('loginLink');
                if (loginLink) {
                    loginLink.textContent = '👨‍💼 ' + admin.fullName.split(' ')[0];
                    loginLink.style.background = 'linear-gradient(45deg, #2ecc71, #27ae60)';
                    loginLink.style.color = 'white';
                    loginLink.style.borderRadius = '20px';
                    loginLink.style.padding = '0.5rem 1rem';
                }
                
                loadAdminDashboard();
                showSuccessMessage('Murakaza neza, ' + admin.fullName + '! 🎉');
            } else {
                showErrorMessage('Username cyangwa password siyo! Wiyandikishe mbere.');
            }
        }

        function adminLogout() {
            // Clear session
            localStorage.removeItem('currentAdmin');
            
            // Hide dashboard and show registration form
            document.getElementById('adminDashboard').style.display = 'none';
            document.getElementById('registrationSection').style.display = 'block';
            document.getElementById('loginSection').style.display = 'none';
            
            // Reset forms
            document.getElementById('adminUsername').value = '';
            document.getElementById('adminPassword').value = '';
            
            // Update navigation
            const loginLink = document.getElementById('loginLink');
            if (loginLink) {
                loginLink.textContent = 'Login';
                loginLink.style.background = '';
                loginLink.style.color = '';
                loginLink.style.borderRadius = '';
                loginLink.style.padding = '';
            }
            
            showSuccessMessage('Mwasohotse neza. Murakaza neza nanone! 👋');
        }

        function loadAdminDashboard() {
            const currentAdmin = JSON.parse(localStorage.getItem('currentAdmin'));
            const messages = JSON.parse(localStorage.getItem('ngomaMessages') || '[]');
            const admins = JSON.parse(localStorage.getItem('ngomaAdmins') || '[]');
            
            // Load admin profile
            if (currentAdmin) {
                document.getElementById('welcomeMessage').textContent = 'Murakaza neza, ' + currentAdmin.fullName + '!';
                document.getElementById('adminProfile').innerHTML = `
                    <p><strong>Izina:</strong> ${currentAdmin.fullName}</p>
                    <p><strong>Email:</strong> ${currentAdmin.email}</p>
                    <p><strong>Telefoni:</strong> ${currentAdmin.phone}</p>
                    <p><strong>Username:</strong> ${currentAdmin.username}</p>
                    <p><strong>Wiyandikishe ku wa:</strong> ${currentAdmin.registrationDate}</p>
                `;
            }

            const today = new Date().toDateString();
            const todayMessages = messages.filter(msg => 
                new Date(msg.timestamp).toDateString() === today
            );

            // Update statistics
            document.getElementById('totalMessages').textContent = messages.length;
            document.getElementById('todayMessages').textContent = todayMessages.length;
            document.getElementById('totalAdmins').textContent = admins.length;

            // Display messages
            const messagesList = document.getElementById('messagesList');
            messagesList.innerHTML = '';

            if (messages.length === 0) {
                messagesList.innerHTML = '<p style="text-align: center; color: #999;">Nta butumwa bwakiriwe.</p>';
                return;
            }

            messages.slice(0, 10).forEach((msg, index) => {
                const messageDiv = document.createElement('div');
                messageDiv.className = 'message-item';
                messageDiv.innerHTML = `
                    <div class="message-header">
                        <span style="color: #667eea;">${msg.name} (${msg.email})</span>
                        <span style="color: #999; font-size: 0.9rem;">${msg.timestamp}</span>
                    </div>
                    <div style="font-weight: bold; color: #333; margin-bottom: 0.5rem;">
                        📞 ${msg.phone || 'Ntabwo yashyizeho'} | 📋 ${msg.subject}
                    </div>
                    <div class="message-content">
                        ${msg.message}
                    </div>
                `;
                messagesList.appendChild(messageDiv);
            });
        }

        // File Upload Functions
        let selectedFiles = [];

        function showUploadForm() {
            if (!checkAdminSession()) return;
            document.getElementById('uploadForm').style.display = 'block';
            document.getElementById('addEventForm').style.display = 'none';
            document.getElementById('addNewsForm').style.display = 'none';
            document.getElementById('fileManager').style.display = 'none';
        }

        function hideUploadForm() {
            document.getElementById('uploadForm').style.display = 'none';
            selectedFiles = [];
            document.getElementById('fileList').innerHTML = '';
        }

        function showFileManager() {
            if (!checkAdminSession()) return;
            document.getElementById('fileManager').style.display = 'block';
            loadFiles();
        }

        function manageFiles() {
            showFileManager();
        }

        function hideFileManager() {
            document.getElementById('fileManager').style.display = 'none';
        }

        function handleDragOver(e) {
            e.preventDefault();
            e.currentTarget.classList.add('drag-over');
        }

        function handleDragLeave(e) {
            e.currentTarget.classList.remove('drag-over');
        }

        function handleFileDrop(e) {
            e.preventDefault();
            e.currentTarget.classList.remove('drag-over');
            const files = Array.from(e.dataTransfer.files);
            processFiles(files);
        }

        function handleFileSelect(e) {
            const files = Array.from(e.target.files);
            processFiles(files);
        }

        function processFiles(files) {
            files.forEach(file => {
                if (file.size > 50 * 1024 * 1024) { // 50MB limit
                    showErrorMessage(`File ${file.name} ni nini cyane (>50MB)!`);
                    return;
                }
                selectedFiles.push(file);
            });
            displaySelectedFiles();
        }

        function displaySelectedFiles() {
            const fileList = document.getElementById('fileList');
            fileList.innerHTML = '<h4 style="color: #667eea; margin-bottom: 1rem;">Files Zahitanwe:</h4>';

            selectedFiles.forEach((file, index) => {
                const fileDiv = document.createElement('div');
                fileDiv.style.cssText = 'display: flex; justify-content: space-between; align-items: center; background: white; padding: 1rem; border-radius: 8px; margin-bottom: 0.5rem; box-shadow: 0 2px 5px rgba(0,0,0,0.1);';
                
                const fileIcon = getFileIcon(file.type);
                const fileSize = (file.size / 1024 / 1024).toFixed(2);
                
                fileDiv.innerHTML = `
                    <div style="display: flex; align-items: center;">
                        <span style="font-size: 2rem; margin-right: 1rem;">${fileIcon}</span>
                        <div>
                            <div style="font-weight: bold; color: #333;">${file.name}</div>
                            <div style="color: #666; font-size: 0.9rem;">${fileSize} MB</div>
                        </div>
                    </div>
                    <button onclick="removeFile(${index})" style="background: #e74c3c; color: white; border: none; padding: 0.5rem 1rem; border-radius: 5px; cursor: pointer;">Kuramo</button>
                `;
                
                fileList.appendChild(fileDiv);
            });
        }

        function removeFile(index) {
            selectedFiles.splice(index, 1);
            displaySelectedFiles();
        }

        function getFileIcon(fileType) {
            if (fileType.startsWith('image/')) return '🖼️';
            if (fileType.startsWith('video/')) return '🎥';
            if (fileType.includes('pdf')) return '📄';
            if (fileType.includes('word') || fileType.includes('document')) return '📝';
            if (fileType.includes('text')) return '📃';
            return '📁';
        }

        function uploadFiles() {
            if (!checkAdminSession()) return;
            if (selectedFiles.length === 0) {
                showErrorMessage('Hitano files mbere yo guploadinga!');
                return;
            }

            const currentAdmin = JSON.parse(localStorage.getItem('currentAdmin'));
            const category = document.getElementById('fileCategory').value;
            const description = document.getElementById('fileDescription').value;

            // Simulate upload progress
            const progressContainer = document.getElementById('uploadProgress');
            const progressBar = document.getElementById('progressBar');
            const uploadBtn = document.getElementById('uploadBtn');
            
            progressContainer.style.display = 'block';
            uploadBtn.disabled = true;
            uploadBtn.textContent = 'Biraploadinga...';

            let progress = 0;
            const uploadInterval = setInterval(() => {
                progress += Math.random() * 15;
                if (progress > 100) progress = 100;
                
                progressBar.style.width = progress + '%';
                progressBar.textContent = Math.round(progress) + '%';
                
                if (progress >= 100) {
                    clearInterval(uploadInterval);
                    
                    // Save files to localStorage
                    let uploadedFiles = JSON.parse(localStorage.getItem('ngomaFiles') || '[]');
                    
                    selectedFiles.forEach(file => {
                        const fileData = {
                            id: Date.now() + Math.random(),
                            name: file.name,
                            type: file.type,
                            size: file.size,
                            category: category,
                            description: description,
                            uploadedBy: currentAdmin.fullName,
                            uploadDate: new Date().toLocaleString('rw-RW'),
                            url: URL.createObjectURL(file) // In real app, this would be server URL
                        };
                        uploadedFiles.push(fileData);
                    });
                    
                    localStorage.setItem('ngomaFiles', JSON.stringify(uploadedFiles));
                    
                    showSuccessMessage(`${selectedFiles.length} file(s) zaploadinze neza! 🎉`);
                    
                    // Reset form
                    selectedFiles = [];
                    document.getElementById('fileList').innerHTML = '';
                    document.getElementById('fileDescription').value = '';
                    progressContainer.style.display = 'none';
                    uploadBtn.disabled = false;
                    uploadBtn.textContent = 'Upload Files 📤';
                    
                    // Update gallery if files are images
                    if (category === 'gallery') {
                        updateGalleryPage();
                    }
                }
            }, 200);
        }

        function loadFiles(filter = 'all') {
            const files = JSON.parse(localStorage.getItem('ngomaFiles') || '[]');
            const filesGrid = document.getElementById('filesGrid');
            
            let filteredFiles = filter === 'all' ? files : files.filter(file => file.category === filter);
            
            if (filteredFiles.length === 0) {
                filesGrid.innerHTML = '<p style="text-align: center; color: #999; grid-column: 1/-1;">Nta files ziri muri iyi category.</p>';
                return;
            }
            
            filesGrid.innerHTML = '';
            
            filteredFiles.forEach(file => {
                const fileDiv = document.createElement('div');
                fileDiv.className = 'file-item';
                
                let preview = '';
                if (file.type.startsWith('image/')) {
                    preview = `<img src="${file.url}" alt="${file.name}" style="width: 100%; height: 120px; object-fit: cover; border-radius: 8px;">`;
                } else {
                    const icon = getFileIcon(file.type);
                    preview = `<div class="file-preview">${icon}</div>`;
                }
                
                const fileSize = (file.size / 1024 / 1024).toFixed(2);
                
                fileDiv.innerHTML = `
                    ${preview}
                    <div class="file-info">
                        <div class="file-name">${file.name}</div>
                        <div class="file-meta">
                            ${fileSize} MB • ${file.category}<br>
                            ${file.uploadDate}<br>
                            by ${file.uploadedBy}
                        </div>
                        ${file.description ? `<p style="font-size: 0.8rem; margin: 0.5rem 0;">${file.description}</p>` : ''}
                        <button class="delete-file" onclick="deleteFile('${file.id}')">Siba</button>
                    </div>
                `;
                
                filesGrid.appendChild(fileDiv);
            });
        }

        function filterFiles(category) {
            loadFiles(category);
        }

        function deleteFile(fileId) {
            if (!confirm('Urashaka rwose gusiba iyi file?')) return;
            
            let files = JSON.parse(localStorage.getItem('ngomaFiles') || '[]');
            files = files.filter(file => file.id != fileId);
            localStorage.setItem('ngomaFiles', JSON.stringify(files));
            
            showSuccessMessage('File yasibwe neza!');
            loadFiles();
            updateGalleryPage();
        }

        function updateGalleryPage() {
            const files = JSON.parse(localStorage.getItem('ngomaFiles') || '[]');
            const imageFiles = files.filter(file => file.type.startsWith('image/') && file.category === 'gallery');
            
            if (imageFiles.length > 0) {
                const galleryContainer = document.querySelector('#gallery .gallery-grid');
                
                // Clear existing gallery and add new images
                galleryContainer.innerHTML = '';
                
                imageFiles.forEach(file => {
                    const galleryItem = document.createElement('div');
                    galleryItem.className = 'gallery-item';
                    galleryItem.style.backgroundImage = `url(${file.url})`;
                    galleryItem.style.backgroundSize = 'cover';
                    galleryItem.style.backgroundPosition = 'center';
                    galleryItem.innerHTML = '';
                    galleryItem.title = file.name;
                    
                    galleryContainer.appendChild(galleryItem);
                });
            }
        }
        function checkAdminSession() {
            const currentAdmin = localStorage.getItem('currentAdmin');
            if (!currentAdmin) {
                showErrorMessage('Ugomba kwinjira mbere yo gukoresha ibi bikoresho!');
                showPage('login');
                return false;
            }
            return true;
        }

        function showAddEventForm() {
            if (!checkAdminSession()) return;
            document.getElementById('addEventForm').style.display = 'block';
            document.getElementById('addNewsForm').style.display = 'none';
        }

        function hideAddEventForm() {
            document.getElementById('addEventForm').style.display = 'none';
        }

        function showAddNewsForm() {
            if (!checkAdminSession()) return;
            document.getElementById('addNewsForm').style.display = 'block';
            document.getElementById('addEventForm').style.display = 'none';
        }

        function hideAddNewsForm() {
            document.getElementById('addNewsForm').style.display = 'none';
        }

        function addNewEvent(event) {
            event.preventDefault();
            if (!checkAdminSession()) return;

            const currentAdmin = JSON.parse(localStorage.getItem('currentAdmin'));
            const eventData = {
                id: Date.now(),
                title: document.getElementById('eventTitle').value,
                date: document.getElementById('eventDate').value,
                location: document.getElementById('eventLocation').value,
                price: document.getElementById('eventPrice').value,
                description: document.getElementById('eventDescription').value,
                addedBy: currentAdmin.fullName,
                dateAdded: new Date().toLocaleString('rw-RW')
            };

            // Save to localStorage
            let events = JSON.parse(localStorage.getItem('ngomaEvents') || '[]');
            events.unshift(eventData);
            localStorage.setItem('ngomaEvents', JSON.stringify(events));

            // Update events page
            updateEventsPage();

            showSuccessMessage('Igikoresha gishya cyongerewe neza! 🎉');
            event.target.reset();
            hideAddEventForm();
        }

        function addNewNews(event) {
            event.preventDefault();
            if (!checkAdminSession()) return;

            const currentAdmin = JSON.parse(localStorage.getItem('currentAdmin'));
            const newsData = {
                id: Date.now(),
                title: document.getElementById('newsTitle').value,
                author: document.getElementById('newsAuthor').value,
                content: document.getElementById('newsContent').value,
                addedBy: currentAdmin.fullName,
                dateAdded: new Date().toLocaleString('rw-RW')
            };

            // Save to localStorage
            let news = JSON.parse(localStorage.getItem('ngomaNews') || '[]');
            news.unshift(newsData);
            localStorage.setItem('ngomaNews', JSON.stringify(news));

            // Update news page
            updateNewsPage();

            showSuccessMessage('Amakuru mashya yongerewe neza! 📰');
            event.target.reset();
            hideAddNewsForm();
        }

        function manageUsers() {
            if (!checkAdminSession()) return;
            
            const admins = JSON.parse(localStorage.getItem('ngomaAdmins') || '[]');
            let userList = 'Abakoresha Admin bose:\n\n';
            
            admins.forEach((admin, index) => {
                userList += `${index + 1}. ${admin.fullName} (${admin.username})\n`;
                userList += `   Email: ${admin.email}\n`;
                userList += `   Yiyandikishe: ${admin.registrationDate}\n\n`;
            });

            alert(userList);
        }

        function exportData() {
            if (!checkAdminSession()) return;
            
            const messages = JSON.parse(localStorage.getItem('ngomaMessages') || '[]');
            const events = JSON.parse(localStorage.getItem('ngomaEvents') || '[]');
            const news = JSON.parse(localStorage.getItem('ngomaNews') || '[]');
            const admins = JSON.parse(localStorage.getItem('ngomaAdmins') || '[]');

            const exportData = {
                messages: messages,
                events: events,
                news: news,
                admins: admins.map(admin => ({
                    fullName: admin.fullName,
                    email: admin.email,
                    username: admin.username,
                    registrationDate: admin.registrationDate
                })), // Remove passwords from export
                exportDate: new Date().toLocaleString('rw-RW')
            };

            // Create downloadable file
            const dataStr = JSON.stringify(exportData, null, 2);
            const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
            
            const exportFileDefaultName = `ngoma-events-data-${new Date().toISOString().split('T')[0]}.json`;
            
            const linkElement = document.createElement('a');
            linkElement.setAttribute('href', dataUri);
            linkElement.setAttribute('download', exportFileDefaultName);
            linkElement.click();

            showSuccessMessage('Amakuru yose yasiwe neza! 💾');
        }

        function updateEventsPage() {
            const events = JSON.parse(localStorage.getItem('ngomaEvents') || '[]');
            const eventsContainer = document.querySelector('#events');
            
            if (events.length > 0) {
                // Find the events container and add new events
                let eventsHtml = `
                    <section class="hero">
                        <h1>Ibikorwa Biteganywa 🎪</h1>
                        <p>Reba ibikorwa bikomeye biteganyijwe mu karere</p>
                    </section>
                `;

                events.forEach(event => {
                    const eventDate = new Date(event.date).toLocaleString('rw-RW');
                    eventsHtml += `
                        <div class="event-item">
                            <h3 class="event-title">${event.title}</h3>
                            <div class="event-meta">📅 ${eventDate} | 📍 ${event.location}</div>
                            <p>${event.description}</p>
                            ${event.price ? `<p><strong>Amafaranga:</strong> ${event.price}</p>` : ''}
                            <div style="font-size: 0.8rem; color: #999; margin-top: 1rem;">
                                Byongerwemo na: ${event.addedBy} ku wa ${event.dateAdded}
                            </div>
                        </div>
                    `;
                });

                eventsContainer.innerHTML = eventsHtml;
            }
        }

        function updateNewsPage() {
            const news = JSON.parse(localStorage.getItem('ngomaNews') || '[]');
            const newsContainer = document.querySelector('#news');
            
            if (news.length > 0) {
                let newsHtml = `
                    <section class="hero">
                        <h1>Amakuru ya None 📰</h1>
                        <p>Amakuru mashya akomeye yo mu karere</p>
                    </section>
                `;

                news.forEach(article => {
                    newsHtml += `
                        <div class="news-item">
                            <h3 class="news-title">${article.title}</h3>
                            <div class="news-meta">📅 ${article.dateAdded} | ✍️ ${article.author}</div>
                            <p>${article.content}</p>
                            <div style="font-size: 0.8rem; color: #999; margin-top: 1rem;">
                                Byongerwemo na admin: ${article.addedBy}
                            </div>
                        </div>
                    `;
                });

                newsContainer.innerHTML = newsHtml;
            }
        }

        // Load dynamic content when page loads
        window.addEventListener('load', function() {
            const currentAdmin = localStorage.getItem('currentAdmin');
            if (currentAdmin) {
                const admin = JSON.parse(currentAdmin);
                // Auto-login if session exists
                document.getElementById('registrationSection').style.display = 'none';
                document.getElementById('loginSection').style.display = 'none';
                document.getElementById('adminDashboard').style.display = 'block';
                
                const loginLink = document.getElementById('loginLink');
                if (loginLink) {
                    loginLink.textContent = '👨‍💼 ' + admin.fullName.split(' ')[0];
                    loginLink.style.background = 'linear-gradient(45deg, #2ecc71, #27ae60)';
                    loginLink.style.color = 'white';
                    loginLink.style.borderRadius = '20px';
                    loginLink.style.padding = '0.5rem 1rem';
                }
                
                loadAdminDashboard();
            }

            // Load dynamic content
            updateEventsPage();
            updateNewsPage();
        });

        // Initialize messages storage if it doesn't exist
        if (!localStorage.getItem('ngomaMessages')) {
            localStorage.setItem('ngomaMessages', JSON.stringify([]));
        }

        // Add scroll effect to header
        window.addEventListener('scroll', () => {
            const header = document.querySelector('header');
            if (window.scrollY > 100) {
                header.style.background = 'rgba(255, 255, 255, 0.98)';
            } else {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
            }
        });

        // Add click animation to gallery items
        document.querySelectorAll('.gallery-item').forEach(item => {
            item.addEventListener('click', () => {
                item.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    item.style.transform = 'scale(1.05) rotate(2deg)';
                }, 150);
            });
        });