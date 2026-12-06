

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

:root {
    --background: #f8fafc;
    --surface: #ffffff;
    --text: #17202a;
    --muted: #64748b;
    --accent: #2563eb;
    --accent-light: #eff6ff;
    --border: #e5e7eb;
    --green: #15803d;
    --red: #dc2626;
    --yellow: #b45309;
}

body {
    min-height: 100vh;
    padding: 24px;

    display: flex;
    justify-content: center;
    align-items: center;

    background: var(--background);
    color: var(--text);

    font-family: -apple-system, BlinkMacSystemFont,
        "Segoe UI", sans-serif;
}

/* Main layout */

.app-container {
    width: 100%;
    max-width: 520px;
}

/* Header */

.app-header {
    display: flex;
    justify-content: space-between;
    align-items: center;

    margin-bottom: 45px;
}

.app-header h1 {
    font-size: 1.65rem;
    font-weight: 750;
    letter-spacing: -0.8px;
}

#high-score-badge {
    color: var(--muted);
    font-size: 0.85rem;
    font-weight: 600;
}

/* Main sections */

.card {
    width: 100%;
    padding: 0;
    background: transparent;
    border: none;
    box-shadow: none;
    border-radius: 0;
}

.hide {
    display: none !important;
}

h2 {
    font-size: 1.7rem;
    line-height: 1.3;
    letter-spacing: -0.7px;
    margin-bottom: 12px;
}

p {
    color: var(--muted);
    font-size: 0.96rem;
    line-height: 1.7;
    margin-bottom: 28px;
}

/* Category selection */

.label {
    display: block;
    color: var(--text);
    font-size: 0.9rem;
    font-weight: 650;
    margin-bottom: 10px;
}

.dropdown {
    width: 100%;
    padding: 14px;

    background: var(--surface);
    color: var(--text);

    border: 1px solid var(--border);
    border-radius: 8px;

    font-size: 0.95rem;
    outline: none;

    margin-bottom: 18px;
}

.dropdown:focus {
    border-color: var(--accent);
}

/* Buttons */

.btn {
    width: 100%;
    padding: 15px;

    border: none;
    border-radius: 8px;

    font-size: 0.95rem;
    font-weight: 650;

    cursor: pointer;
    transition: background 0.2s ease;
}

.primary-btn {
    background: var(--accent);
    color: #ffffff;
}

.primary-btn:hover {
    background: #1d4ed8;
}

button:focus-visible,
select:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 3px;
}

/* Quiz HUD */

.hud {
    display: flex;
    justify-content: space-between;
    align-items: center;

    gap: 10px;
    margin-bottom: 22px;

    font-size: 0.88rem;
    font-weight: 650;
}

.timer-pill {
    color: var(--yellow);
    background: var(--accent-light);

    padding: 6px 10px;
    border-radius: 6px;
}

/* Progress bar */

.progress-track {
    width: 100%;
    height: 4px;

    background: var(--border);
    border-radius: 10px;

    overflow: hidden;
    margin-bottom: 30px;
}

.progress-fill {
    height: 100%;
    width: 0%;

    background: var(--accent);
    transition: width 0.3s ease;
}

/* Question */

#question-text {
    font-size: 1.35rem;
    line-height: 1.5;
    margin-bottom: 25px;
}

/* Answer options */

.options-grid {
    display: flex;
    flex-direction: column;
    gap: 11px;
}

.option-btn {
    width: 100%;
    padding: 15px;

    text-align: left;

    background: transparent;
    color: var(--text);

    border: 1px solid var(--border);
    border-radius: 8px;

    font-size: 0.94rem;
    line-height: 1.5;

    cursor: pointer;
    transition: background 0.15s, border-color 0.15s;
}

.option-btn:hover:not(:disabled) {
    background: var(--accent-light);
    border-color: var(--accent);
}

.option-btn:disabled {
    cursor: default;
    opacity: 1;
}

/* Answer feedback */

.option-btn.correct {
    background: #f0fdf4;
    border-color: var(--green);
    color: var(--green);
}

.option-btn.wrong {
    background: #fef2f2;
    border-color: var(--red);
    color: var(--red);
}

.feedback {
    min-height: 26px;
    margin-top: 18px;
    margin-bottom: 0;

    font-size: 0.9rem;
    font-weight: 650;
}

/* Results */

.big-score {
    font-size: 2rem;
    font-weight: 800;
    letter-spacing: -1px;

    color: var(--accent);
    margin: 20px 0 12px;
}

/* Mobile */

@media (max-width: 480px) {
    body {
        padding: 22px;
        align-items: flex-start;
        padding-top: 65px;
    }

    .app-header {
        margin-bottom: 42px;
    }

    .app-header h1 {
        font-size: 1.5rem;
    }

    h2 {
        font-size: 1.5rem;
    }

    #question-text {
        font-size: 1.2rem;
    }

    .hud {
        font-size: 0.8rem;
    }
}
      
