const colors = [
    "#FF7F7F",
    "#FFBF7F",
    "#FFDF7F",
    "#FFFF7F",
    "#BFFF7F",
    "#7FFF7F",
    "#7FFFFF",
    "#7FBFFF",
    "#7F7FFF",
    "#FF7FFF",
    "#BF7FBF",
    "#CFCFCF",
];


const settingsModal = document.querySelector('.settings-modal');

const colorsContainer = settingsModal.querySelector('.colors');

const tiersContainer = document.querySelector('.tiers');


const createTier = (label='Change me') => {

    const tierColor = colors[tiersContainer.children.length % colors.length];

    const tier = document.createElement('div');
    tier.className = 'tier';
    tier.innerHTML = `
    <div class="label" contenteditable="plaintext-only" style="--color: ${tierColor}">
        <span>${label}</span>
    </div>
    <div class="items"></div>
    <div class="controls">
        <button class="settings"><i class="bi bi-gear-fill"></i></button>
        <button class="moveup"><i class="bi bi-chevron-up"></i></button>
        <button class="movedown"><i class="bi bi-chevron-down"></i></button>
    </div>
    `

    return tier;
};

const initColorOptions = () => {
    colors.forEach((color) => {
        const label = document.createElement("label");
        label.style.setProperty("--color", color);
        label.innerHTML = `<input type="radio" name="color" value="${color}" />`;
        colorsContainer.appendChild(label);
    });
};


const initDefaultTierList = () => {
    ['S', 'A', 'B', 'C', 'D'].forEach((label) => {
        tiersContainer.appendChild(createTier(label));
    });
}


initDefaultTierList();
initColorOptions();

document.querySelector('h1').addEventListener('click', () => {
    tiersContainer.appendChild(createTier());
});



