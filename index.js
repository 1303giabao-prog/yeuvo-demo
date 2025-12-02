const yesButton = document.getElementById('yes');
const loveButton = document.getElementById('love');
const output = document.getElementById('responseOutput');

yesButton.onclick = function() {
    output.textContent = 'Anh yêu em lắm';
}

loveButton.onclick = function() {
    output.textContent = 'Ben yeu em nhieu nhat the gioi';
}