// Progress Tracker for AI and Analytics Course

// Get stored progress data or initialize empty data
let visitedSections = JSON.parse(localStorage.getItem('visitedSections')) || [];
let completedQuestions = JSON.parse(localStorage.getItem('completedQuestions')) || {};
let completedExercises = JSON.parse(localStorage.getItem('completedExercises')) || {};

// Update progress bar
function updateProgressBar() {
    const progressFill = document.getElementById('progress-fill');
    const progressPercentage = document.getElementById('progress-percentage');
    
    if (!progressFill || !progressPercentage) return;
    
    // Calculate progress percentage
    // We have 9 sections (sections 1-8 + glossary) and approx 20 activities
    const sectionWeight = 10; // 9 sections * ~1.1 points each = ~10 points
    const activityWeight = 10; // Questions and exercises = ~10 points
    
    // Count unique sections visited (max 9)
    const uniqueSections = new Set(visitedSections);
    const sectionProgress = Math.min(uniqueSections.size, 9) / 9 * sectionWeight;
    
    // Count total completed activities
    let totalActivities = 0;
    Object.values(completedQuestions).forEach(arr => {
        totalActivities += arr.length;
    });
    Object.values(completedExercises).forEach(arr => {
        totalActivities += arr.length;
    });
    
    // Assuming there are about 20 total activities
    const activityProgress = Math.min(totalActivities, 20) / 20 * activityWeight;
    
    // Calculate total progress percentage
    const totalProgress = Math.round(sectionProgress + activityProgress);
    
    // Update DOM
    progressFill.style.width = `${totalProgress}%`;
    progressPercentage.textContent = `${totalProgress}%`;
}

// Mark a section as visited
function markSectionVisited(sectionId) {
    if (!visitedSections.includes(sectionId)) {
        visitedSections.push(sectionId);
        localStorage.setItem('visitedSections', JSON.stringify(visitedSections));
        updateProgressBar();
    }
}

// Mark a question as completed
function updateQuestionCompleted(sectionId, questionId) {
    if (!completedQuestions[sectionId]) {
        completedQuestions[sectionId] = [];
    }
    
    if (!completedQuestions[sectionId].includes(questionId)) {
        completedQuestions[sectionId].push(questionId);
        localStorage.setItem('completedQuestions', JSON.stringify(completedQuestions));
        updateProgressBar();
    }
}

// Mark an exercise as completed
function updateExerciseCompleted(sectionId, exerciseId) {
    if (!completedExercises[sectionId]) {
        completedExercises[sectionId] = [];
    }
    
    if (!completedExercises[sectionId].includes(exerciseId)) {
        completedExercises[sectionId].push(exerciseId);
        localStorage.setItem('completedExercises', JSON.stringify(completedExercises));
        updateProgressBar();
    }
}

// Check if a question is completed
function isQuestionCompleted(sectionId, questionId) {
    return completedQuestions[sectionId] && completedQuestions[sectionId].includes(questionId);
}

// Check if an exercise is completed
function isExerciseCompleted(sectionId, exerciseId) {
    return completedExercises[sectionId] && completedExercises[sectionId].includes(exerciseId);
}

// Reset progress (for development/testing)
function resetProgress() {
    localStorage.removeItem('visitedSections');
    localStorage.removeItem('completedQuestions');
    localStorage.removeItem('completedExercises');
    visitedSections = [];
    completedQuestions = {};
    completedExercises = {};
    updateProgressBar();
}

// Initialize progress tracking
document.addEventListener('DOMContentLoaded', function() {
    updateProgressBar();
});