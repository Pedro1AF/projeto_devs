
const fileInput = document.getElementById('fileInput');
const profilePic = document.getElementById('profilePic');
const profileImage = document.getElementById('profileImage');
const inputTelefone = document.getElementById('telefone');

profilePic.addEventListener('click', () => {
    fileInput.click();
});

fileInput.addEventListener('change', () => {
    const file = fileInput.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            profileImage.src = e.target.result;
            profileImage.style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
});

document.getElementById('profileForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const age = document.getElementById('age').value.trim();

    console.log({ name, phone, age });
    alert('Perfil salvo com sucesso!');
});

inputTelefone.addEventListener('input', function (e) {
    let valor = e.target.value;
    valor = valor.replace(/\D/g, '');
    e.target.value = valor;
});
