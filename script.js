function trackProgress(progressTracker, increment) {
    return progressTracker += increment;
    }
    
    /* Example usage: */
    let pushUpProgress = 0;
    pushUpProgress = trackProgress(pushUpProgress, 10); // adds 10 reps to progress
    console.log(`My push-up progress is now ${pushUpProgress}`);