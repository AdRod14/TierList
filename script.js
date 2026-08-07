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

const initColorOptions = () => {
    colors.forEach((color) => {
        const label = document.createElement("label");
        label.style.setProperty("--color", color);
        label.innerHTML = `<input type="radio" name="color" value="${color}" />`;
        colorsContainer.appendChild(label);
    });
}


initColorOptions();




