// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // Check if we're on the analyzer page
    const analyzerPage = document.querySelector('.analyzer-page');
    if (!analyzerPage) return;

    // Get elements
    const uploadButton = document.getElementById('uploadButton');
    const resumeFile = document.getElementById('resumeFile');
    const uploadBox = document.getElementById('uploadBox');
    const fileName = document.getElementById('fileName');
    const analyzeButton = document.getElementById('analyzeButton');
    const jobDescription = document.getElementById('jobDescription');
    
    // Result elements
    const scoreDisplay = document.getElementById('scoreDisplay');
    const scoreLabel = document.getElementById('scoreLabel');
    const analysisText = document.getElementById('analysisText');
    const improvementsList = document.getElementById('improvementsList');

    let uploadedFile = null;

    // Upload button click
    uploadButton.addEventListener('click', () => {
        resumeFile.click();
    });

    // Upload box click
    uploadBox.addEventListener('click', (e) => {
        if (e.target !== uploadButton) {
            resumeFile.click();
        }
    });

    // File upload handler
    resumeFile.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            // Check file size (5MB limit)
            if (file.size > 5 * 1024 * 1024) {
                alert('File size must be less than 5MB');
                return;
            }

            // Check file type
            const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
            if (!validTypes.includes(file.type)) {
                alert('Please upload a PDF, DOC, or DOCX file');
                return;
            }

            uploadedFile = file;
            fileName.textContent = `✓ ${file.name}`;
            fileName.style.display = 'block';
            
            // Change upload box appearance
            uploadBox.style.borderColor = '#8b5cf6';
            uploadBox.style.background = '#faf5ff';
        }
    });

    // Drag and drop functionality
    uploadBox.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadBox.style.borderColor = '#8b5cf6';
        uploadBox.style.background = '#faf5ff';
    });

    uploadBox.addEventListener('dragleave', (e) => {
        e.preventDefault();
        if (!uploadedFile) {
            uploadBox.style.borderColor = '#d1d5db';
            uploadBox.style.background = 'transparent';
        }
    });

    uploadBox.addEventListener('drop', (e) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        
        if (file) {
            // Validate file
            if (file.size > 5 * 1024 * 1024) {
                alert('File size must be less than 5MB');
                return;
            }

            const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
            if (!validTypes.includes(file.type)) {
                alert('Please upload a PDF, DOC, or DOCX file');
                return;
            }

            uploadedFile = file;
            fileName.textContent = `✓ ${file.name}`;
            fileName.style.display = 'block';
        }
    });

    // Analyze button click
    analyzeButton.addEventListener('click', async () => {
        // Validation
        if (!uploadedFile) {
            alert('Please upload your resume first');
            return;
        }

        if (!jobDescription.value.trim()) {
            alert('Please paste a job description');
            return;
        }

        // Disable button and show loading state
        analyzeButton.disabled = true;
        analyzeButton.textContent = '⏳ Analyzing...';

        // Simulate analysis (replace with actual API call)
        await simulateAnalysis();

        // Re-enable button
        analyzeButton.disabled = false;
        analyzeButton.textContent = '🔍 Analyze Resume';
    });

    // Simulate analysis function (replace with real API call)
    async function simulateAnalysis() {
        return new Promise((resolve) => {
            setTimeout(() => {
                // Generate a random score between 65-95
                const score = Math.floor(Math.random() * 30) + 65;
                
                // Update score
                const scoreNumber = document.querySelector('.score-number');
                scoreNumber.textContent = score;
                
                // Update score label
                let label = '';
                let labelColor = '';
                if (score >= 85) {
                    label = 'Excellent! Your resume is well-optimized';
                    labelColor = '#10b981';
                } else if (score >= 70) {
                    label = 'Good! Some improvements recommended';
                    labelColor = '#f59e0b';
                } else {
                    label = 'Needs improvement for better results';
                    labelColor = '#ef4444';
                }
                scoreLabel.textContent = label;
                scoreLabel.style.color = labelColor;
                scoreNumber.style.color = labelColor;

                // Update analysis text
                analysisText.textContent = `Your resume shows ${score >= 75 ? 'strong' : 'moderate'} alignment with the job requirements. The document structure is ${score >= 80 ? 'clear and well-organized' : 'good but could be improved'}. Your skills section ${score >= 85 ? 'effectively highlights' : 'mentions'} relevant competencies. ${score >= 80 ? 'The formatting is ATS-friendly and should parse correctly through applicant tracking systems.' : 'Consider restructuring some sections to improve ATS compatibility.'}`;

                // Update improvements list
                const improvements = [
                    'Add more quantifiable achievements with specific metrics',
                    'Include keywords from the job description naturally',
                    'Expand the skills section with relevant technologies',
                    'Add a brief professional summary at the top',
                    'Use consistent formatting throughout the document',
                    'Remove any graphics or tables that may confuse ATS'
                ];

                // Randomly select 3-5 improvements
                const numImprovements = Math.floor(Math.random() * 3) + 3;
                const selectedImprovements = improvements
                    .sort(() => Math.random() - 0.5)
                    .slice(0, numImprovements);

                improvementsList.innerHTML = selectedImprovements
                    .map(imp => `<li>${imp}</li>`)
                    .join('');

                // Smooth scroll to results
                document.getElementById('resultsSection').scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'nearest' 
                });

                resolve();
            }, 2000); // 2 second delay for simulation
        });
    }

    // Add smooth animations to cards on scroll (optional enhancement)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all cards
    document.querySelectorAll('.card, .result-card, .feature-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease';
        observer.observe(card);
    });
});