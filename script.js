document.addEventListener('DOMContentLoaded', () => {
    // Character Counter
    const summaryInput = document.getElementById('summary');
    const summaryCounter = document.getElementById('summary-counter');
    
    summaryInput.addEventListener('input', () => {
        summaryCounter.textContent = summaryInput.value.length;
    });

    // Dynamic Fields HTML templates
    const expTemplate = `
        <input type="text" class="exp-title" placeholder="Job Title">
        <input type="text" class="exp-company" placeholder="Company">
        <input type="text" class="exp-duration" placeholder="Duration">
        <textarea class="exp-desc" rows="3" placeholder="Bullet point achievements (one per line)"></textarea>
        <button type="button" class="remove-btn" onclick="this.parentElement.remove()">Remove</button>
    `;

    const projTemplate = `
        <input type="text" class="proj-title" placeholder="Project Title">
        <input type="text" class="proj-tools" placeholder="Tools Used">
        <textarea class="proj-desc" rows="3" placeholder="Description (one point per line)"></textarea>
        <button type="button" class="remove-btn" onclick="this.parentElement.remove()">Remove</button>
    `;

    // Add Work Experience
    document.getElementById('add-exp-btn').addEventListener('click', () => {
        const div = document.createElement('div');
        div.className = 'dynamic-entry';
        div.dataset.type = 'experience';
        div.innerHTML = expTemplate;
        document.getElementById('experience-container').appendChild(div);
    });

    // Add Project
    document.getElementById('add-proj-btn').addEventListener('click', () => {
        const div = document.createElement('div');
        div.className = 'dynamic-entry';
        div.dataset.type = 'project';
        div.innerHTML = projTemplate;
        document.getElementById('projects-container').appendChild(div);
    });

    // Navigation and Generation
    const formSection = document.getElementById('form-section');
    const previewSection = document.getElementById('preview-section');
    const generateBtn = document.getElementById('generate-btn');
    const editBtn = document.getElementById('edit-btn');
    const downloadBtn = document.getElementById('download-btn');

    generateBtn.addEventListener('click', () => {
        populatePreview();
        formSection.classList.remove('active');
        previewSection.classList.add('active');
        window.scrollTo(0, 0);
    });

    editBtn.addEventListener('click', () => {
        previewSection.classList.remove('active');
        formSection.classList.add('active');
        window.scrollTo(0, 0);
    });

    function populatePreview() {
        // Basic Info
        document.getElementById('preview-name').textContent = document.getElementById('fullName').value || 'Your Name';
        document.getElementById('preview-phone').textContent = document.getElementById('phone').value;
        document.getElementById('preview-email').textContent = document.getElementById('email').value;
        document.getElementById('preview-location').textContent = document.getElementById('location').value;
        
        const linkedin = document.getElementById('linkedin').value;
        document.getElementById('preview-linkedin').textContent = linkedin;
        document.getElementById('preview-linkedin').parentElement.style.display = linkedin ? 'flex' : 'none';

        const portfolio = document.getElementById('portfolio').value;
        document.getElementById('preview-portfolio').textContent = portfolio;
        document.getElementById('portfolio-container').style.display = portfolio ? 'flex' : 'none';

        // Summary
        document.getElementById('preview-summary').textContent = document.getElementById('summary').value;

        // Skills
        const skillsArray = document.getElementById('skills').value.split(',').map(s => s.trim()).filter(s => s);
        const skillsList = document.getElementById('preview-skills');
        skillsList.innerHTML = '';
        skillsArray.forEach(skill => {
            const li = document.createElement('li');
            li.textContent = skill;
            skillsList.appendChild(li);
        });

        // Languages
        const langArray = document.getElementById('languages').value.split(',').map(l => l.trim()).filter(l => l);
        const langList = document.getElementById('preview-languages');
        langList.innerHTML = '';
        langArray.forEach(lang => {
            const li = document.createElement('li');
            li.textContent = lang;
            langList.appendChild(li);
        });

        // Education & Certifications
        document.getElementById('preview-education').innerHTML = document.getElementById('education').value.replace(/\n/g, '<br>');
        document.getElementById('preview-certifications').innerHTML = document.getElementById('certifications').value.replace(/\n/g, '<br>');

        // Experience
        const expContainer = document.getElementById('preview-experience');
        expContainer.innerHTML = '';
        document.querySelectorAll('.dynamic-entry[data-type="experience"]').forEach(entry => {
            const title = entry.querySelector('.exp-title').value;
            const company = entry.querySelector('.exp-company').value;
            const duration = entry.querySelector('.exp-duration').value;
            const desc = entry.querySelector('.exp-desc').value;

            if (title || company) {
                const item = document.createElement('div');
                item.className = 'timeline-item';
                
                // Format bullets
                const bulletsHTML = desc.split('\n').map(line => line.trim() ? `<li>${line}</li>` : '').join('');
                const descHTML = bulletsHTML ? `<ul class="item-desc">${bulletsHTML}</ul>` : '';

                item.innerHTML = `
                    <div class="item-header">
                        <div class="item-title">${title}</div>
                        <div class="item-date">${duration}</div>
                    </div>
                    <div class="item-subtitle">${company}</div>
                    ${descHTML}
                `;
                expContainer.appendChild(item);
            }
        });

        // Projects
        const projContainer = document.getElementById('preview-projects');
        projContainer.innerHTML = '';
        document.querySelectorAll('.dynamic-entry[data-type="project"]').forEach(entry => {
            const title = entry.querySelector('.proj-title').value;
            const tools = entry.querySelector('.proj-tools').value;
            const desc = entry.querySelector('.proj-desc').value;

            if (title) {
                const item = document.createElement('div');
                item.className = 'timeline-item';
                
                // Format bullets
                const bulletsHTML = desc.split('\n').map(line => line.trim() ? `<li>${line}</li>` : '').join('');
                const descHTML = bulletsHTML ? `<ul class="item-desc">${bulletsHTML}</ul>` : '';

                item.innerHTML = `
                    <div class="item-header">
                        <div class="item-title">${title}</div>
                    </div>
                    <div class="item-subtitle">${tools}</div>
                    ${descHTML}
                `;
                projContainer.appendChild(item);
            }
        });
    }

    // PDF Download Logic
    downloadBtn.addEventListener('click', () => {
        const element = document.getElementById('resume-preview');
        
        // Hide scrollbars temporarily while printing if any
        document.body.style.overflow = 'hidden';
        
        const opt = {
            margin:       0,
            filename:     `${document.getElementById('fullName').value.replace(/\s+/g, '_')}_Resume.pdf`,
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2, useCORS: true },
            jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        html2pdf().set(opt).from(element).save().then(() => {
            document.body.style.overflow = 'auto';
        });
    });

    // Initialize character counter on load
    if(summaryInput) {
        summaryCounter.textContent = summaryInput.value.length;
    }
});
