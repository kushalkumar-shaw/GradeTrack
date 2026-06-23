document.addEventListener('DOMContentLoaded', () => {
    const subjectsContainer = document.getElementById('subjects-container');
    const addSubjectBtn = document.getElementById('add-subject-btn');
    const gradeForm = document.getElementById('grade-form');
    const resultSection = document.getElementById('result-section');
    const resetBtn = document.getElementById('reset-btn');

    const totalMarksEl = document.getElementById('total-marks');
    const percentageEl = document.getElementById('percentage');
    const gradeEl = document.getElementById('grade');
    const statusEl = document.getElementById('status');

    let subjectCount = 0;

    // Initial setup with 3 default subjects
    const defaultSubjects = ['Math', 'Science', 'English'];
    defaultSubjects.forEach(name => addSubjectRow(name));

    addSubjectBtn.addEventListener('click', () => addSubjectRow());

    gradeForm.addEventListener('submit', (e) => {
        e.preventDefault();
        calculate();
    });

    resetBtn.addEventListener('click', resetCalculator);

    function addSubjectRow(defaultName = '') {
        subjectCount++;
        const rowId = `subject-${subjectCount}`;
        
        const row = document.createElement('div');
        row.className = 'subject-row';
        row.id = rowId;

        row.innerHTML = `
            <div class="input-group">
                <label for="name-${rowId}">Subject Name</label>
                <input type="text" id="name-${rowId}" value="${defaultName}" placeholder="e.g. Chemistry" required>
            </div>
            <div class="input-group">
                <label for="obtained-${rowId}">Marks Obtained</label>
                <input type="number" id="obtained-${rowId}" class="mark-input" min="0" step="0.1" placeholder="0" required>
            </div>
            <div class="input-group">
                <label for="max-${rowId}">Max Marks</label>
                <input type="number" id="max-${rowId}" class="max-input" min="1" step="1" value="100" required>
            </div>
            <button type="button" class="btn icon-btn remove-btn" aria-label="Remove subject">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
            </button>
        `;

        // Add event listener to remove button
        const removeBtn = row.querySelector('.remove-btn');
        removeBtn.addEventListener('click', () => {
            if (subjectsContainer.children.length > 1) {
                row.remove();
                // Hide results if we change inputs
                resultSection.classList.add('hidden');
            } else {
                alert('You must have at least one subject to calculate grades.');
            }
        });

        // Add input validation styling
        const obtainedInput = row.querySelector(`#obtained-${rowId}`);
        const maxInput = row.querySelector(`#max-${rowId}`);

        const validateInputs = () => {
            const obtained = parseFloat(obtainedInput.value);
            const max = parseFloat(maxInput.value);
            
            if (obtained > max) {
                obtainedInput.classList.add('error');
            } else {
                obtainedInput.classList.remove('error');
            }
            resultSection.classList.add('hidden'); // hide results on edit
        };

        obtainedInput.addEventListener('input', validateInputs);
        maxInput.addEventListener('input', validateInputs);

        subjectsContainer.appendChild(row);
    }

    function calculate() {
        let totalObtained = 0;
        let totalMax = 0;
        let isValid = true;

        const rows = document.querySelectorAll('.subject-row');
        
        rows.forEach(row => {
            const obtainedInput = row.querySelector('.mark-input');
            const maxInput = row.querySelector('.max-input');
            
            const obtained = parseFloat(obtainedInput.value);
            const max = parseFloat(maxInput.value);

            if (isNaN(obtained) || isNaN(max) || obtained < 0 || max <= 0) {
                isValid = false;
                obtainedInput.classList.add('error');
            } else if (obtained > max) {
                isValid = false;
                obtainedInput.classList.add('error');
                alert(`Marks obtained cannot exceed max marks in ${row.querySelector('input[type="text"]').value || 'a subject'}`);
            } else {
                obtainedInput.classList.remove('error');
                totalObtained += obtained;
                totalMax += max;
            }
        });

        if (!isValid) return;

        const percentage = (totalObtained / totalMax) * 100;
        
        displayResults(totalObtained, totalMax, percentage);
    }

    function displayResults(obtained, max, percentage) {
        // Determine Grade
        let grade = 'F';
        let status = 'Fail';

        if (percentage >= 90) {
            grade = 'A';
            status = 'Pass';
        } else if (percentage >= 80) {
            grade = 'B';
            status = 'Pass';
        } else if (percentage >= 70) {
            grade = 'C';
            status = 'Pass';
        } else if (percentage >= 60) {
            grade = 'D';
            status = 'Pass';
        }

        totalMarksEl.textContent = `${obtained} / ${max}`;
        percentageEl.textContent = `${percentage.toFixed(1)}%`;
        
        gradeEl.textContent = grade;
        gradeEl.setAttribute('data-grade', grade);
        
        statusEl.textContent = status;
        statusEl.setAttribute('data-status', status);

        resultSection.classList.remove('hidden');
        
        // Scroll to results smoothly
        resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function resetCalculator() {
        gradeForm.reset();
        resultSection.classList.add('hidden');
        
        // Reset to exactly 3 default subjects
        subjectsContainer.innerHTML = '';
        subjectCount = 0;
        defaultSubjects.forEach(name => addSubjectRow(name));
    }
});
