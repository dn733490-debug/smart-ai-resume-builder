document.addEventListener('DOMContentLoaded', () => {
            const form = document.getElementById('resume-form');
            const preview = document.getElementById('resume-preview');
            const themeBtns = document.querySelectorAll('.theme-btn');
            const downloadBtn = document.getElementById('download-pdf');
            const resetBtn = document.getElementById('reset-form');

            // Live preview update
            form.addEventListener('input', (e) => {
                const id = e.target.id;
                const value = e.target.value;
                const previewElement = document.getElementById(`preview-${id}`);
                if (previewElement) {
                    if (previewElement.tagName === 'A') {
                        previewElement.href = value || '#';
                        previewElement.textContent = value || 'Not provided';
                    } else {
                        previewElement.textContent = value || 'Not provided';
                    }
                     }
            });

            // Theme toggle
            themeBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    document.body.setAttribute('data-theme', btn.dataset.theme);
                });
            });

            // Download PDF
            downloadBtn.addEventListener('click', () => {
                try {
                    const element = document.querySelector('.resume');
                    const opt = {
                        margin: [0.5, 0.5, 0.5, 0.5], // Top, right, bottom, left margins
                        filename: 'resume.pdf',image: { type: 'jpeg', quality: 0.98 },
                        html2canvas: { scale: 2, useCORS: true },
                        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
                    };
                    html2pdf().set(opt).from(element).save();
                } catch (error) {
                    console.error('PDF generation failed:', error);
                    alert('PDF download failed. Check console for details.');
                }
            });
// Reset form
            resetBtn.addEventListener('click', () => {
                form.reset();
                // Reset preview manually
                const inputs = form.querySelectorAll('input, textarea');
                inputs.forEach(input => {
                    const previewElement = document.getElementById(`preview-${input.id}`);
                    if (previewElement) {
                        if (previewElement.tagName === 'A') {
                            previewElement.href = '#';
                            previewElement.textContent = 'Not provided';
                        } else {
                            previewElement.textContent = 'Not provided';
                        }
                    }
                });
            });
        });
    
