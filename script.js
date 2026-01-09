function tindis()
{
    const input = document.getElementById("input");
    const isiTugas = input.value;

    simpanData();

    if(isiTugas === ''){
        alert('seng oleh kosong inputan neh!!');
        return
    }

    const ul = document.getElementById("tugas");
    const li = document.createElement("li");

    li.innerHTML = `
    <span onclick="toggleSelesai(this)">${isiTugas}</span>
    <button class="busek" onclick="toggleBusek(this)">Hapus</button>
    `;

    ul.appendChild(li);

    input.value = '';
}

function toggleSelesai(elemen)
{
    elemen.parentElement.classList.toggle('mari');
    simpanData();
}

function toggleBusek(elemen)
{
    elemen.parentElement.remove();
    simpanData();
}

function simpanData()
{
    const ul = document.getElementById('tugas');
    localStorage.setItem('daftarTugas', ul.innerHTML);
}

function muatData()
{
    const load = localStorage.getItem('daftarTugas');
    if(load){
        document.getElementById('tugas').innerHTML = load;
    }
}

muatData();