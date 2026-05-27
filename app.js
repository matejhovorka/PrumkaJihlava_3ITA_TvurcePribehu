document.addEventListener('DOMContentLoaded', () => {
    const setupPage = document.getElementById('setupPage');
    const indexPage = document.getElementById('indexPage');
    const startInput = document.getElementById('start');
    const twistInput = document.getElementById('twist');
    const endInput = document.getElementById('end');
    const storyStart = document.getElementById('storyStart');
    const storyTwist = document.getElementById('storyTwist');
    const storyEnd = document.getElementById('storyEnd');
    const saveButton = document.getElementById('saveStory');
    const editButton = document.getElementById('editStory');

    // Načtení uloženého příběhu
    function loadStory() {
        const story = JSON.parse(localStorage.getItem('story')) || {
            start: '',
            twist: '',
            end: '',
        };
        startInput.value = story.start;
        twistInput.value = story.twist;
        endInput.value = story.end;
        storyStart.textContent = story.start;
        storyTwist.textContent = story.twist;
        storyEnd.textContent = story.end;
    }

    // Uložení příběhu
    saveButton.addEventListener('click', () => {
        const story = {
            start: startInput.value,
            twist: twistInput.value,
            end: endInput.value,
        };
        localStorage.setItem('story', JSON.stringify(story));
        loadStory();
        setupPage.classList.add('hidden');
        indexPage.classList.remove('hidden');
    });

    // Přepnutí na stránku nastavení
    editButton.addEventListener('click', () => {
        setupPage.classList.remove('hidden');
        indexPage.classList.add('hidden');
    });

    // Inicializace
    loadStory();
});
