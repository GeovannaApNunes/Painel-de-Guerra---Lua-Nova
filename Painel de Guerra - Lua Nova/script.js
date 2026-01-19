const SENHAS = { mestre: "Olimpo_Alpha.01", blue: "Blue_Squad#Delta", red: "Red_Front#Gamma" };

    const blueNPCs = [
        { name: "Arthur", house: "Chale 6 - Atena", st: 100, def: 18, abi: "Radar Lógico", desc: "Mapeia o campo e batedores.", img: "/assets/Arthur.jpg" },
        { name: "Clarisse", house: "Chale 5 - Ares", st: 150, def: 20, abi: "Barreira", desc: "Ataque extra na bandeira.", img: "/assets/Clarisse La Rue.jpg" },
        { name: "Ferro", house: "Chale 9 - Hefesto", st: 130, def: 22, abi: "Muralha", desc: "Cria barricadas no caminho.", img: "/assets/Ferro.jpg" },
        { name: "Vitor", house: "Chale 1 - Zeus", st: 110, def: 17, abi: "Decreto", desc: "Paralisa por voz (1 turno).", img: "/assets/Vitor.jpg" },
        { name: "Flora", house: "Chale 4 - Deméter", st: 95, def: 15, abi: "Vinhas", desc: "Cria terreno difícil.", img: "/assets/Flora.jpg" },
        { name: "Vico", house: "Chale 17 - Nike", st: 115, def: 18, abi: "Vontade", desc: "Aumenta Defesa de aliados.", img: "/assets/Vico.jpg" },
        { name: "Paola", house: "Chale 17 - Nike", st: 130, def: 17, abi: "Contra-atq", desc: "Devolve dano ao atacante.", img: "/assets/Paola.jpg" },
        { name: "Kai", house: "Chale 3 - Poseidon", st: 110, def: 16, abi: "Lama", desc: "Atrasa velocistas.", img:"/assets/Kai.jpg" },
        { name: "Félix", house: "Chale 5 - Ares", st: 110, def: 19, abi: "Tiro", desc: "Nunca erra o primeiro tiro.", img: "/assets/Felix.jpg" },
        { name: "Guto", house: "Chale 9 - Hefesto", st: 90, def: 16, abi: "Drone", desc: "Visão aérea do campo.", img: "/assets/Guto.jpg" },
        { name: "Tião", house: "Chale 4 - Deméter", st: 120, def: 18, abi: "Cura Rural", desc: "Ignora o primeiro dano.", img: "/assets/Tião.jpg" },
        { name: "Enzo", house: "Chale 10 - Afrodite", st: 105, def: 14, abi: "Beleza Distrativa", desc: "Inimigos perdem 1 ação.", img: "assets/Enzo.jpg" },
        { name: "Bia", house: "Chale 6 - Atena", st: 80, def: 15, abi: "Hacker", desc: "Corta rádio adversário.", img: "/assets/Bia.jpg" }
    ];

    const redNPCs = [
        { name: "Léo", house: "Chale 11 - Hermes", st: 110, def: 15, abi: "Vento", desc: "Dobra mov e ignora ataques.", img: "/assets/Léo.jpg" },
        { name: "Thalia", house: "Chale 5 - Ares", st: 125, def: 19, abi: "Frenesi", desc: "Dano por aliado paralisado.", img: "/assets/Thalia.jpg" },
        { name: "Iara", house: "Chale 1 - Zeus", st: 100, def: 18, abi: "Pressão", desc: "Esmaga a defesa oponente.", img: "/assets/Iara.jpg" },
        { name: "Sol", house: "Chale 7 - Apolo", st: 90, def: 16, abi: "Fumaça", desc: "Cria cegueira na área.", img: "/assets/Sol.jpg" },
        { name: "Mortina", house: "Chale 13 - Hades", st: 85, def: 14, abi: "Fantasma", desc: "Atravessa muros por 1 turno.", img: "/assets/Mortina.jpg" },
        { name: "Erik", house: "Chale 22 - Thanatos", st: 90, def: 16, abi: "Pânico", desc: "Drena ST passivamente.", img:"/assets/Erik.jpg" },
        { name: "Valentina", house: "Chale 10 - Afrodite", st: 85, def: 13, abi: "Charme", desc: "Impede ações de um defensor.", img:"/assets/Valentina.jpg" },
        { name: "Zeca", house: "Chale 11 - Hermes", st: 100, def: 14, abi: "Parkour", desc: "Salta obstáculos.", img: "/assets/Zeca.jpg" },
        { name: "Dr. Rafael", house: "Chale 7 - Apolo", st: 85, def: 15, abi: "Cura", desc: "Restaura 20 ST de aliado.", img: "/assets/dr. rafael.jpg" },
        { name: "Dante", house: "Chale 13 - Hades", st: 105, def: 17, abi: "Gelo", desc: "Dano e lentidão glacial.", img:"/assets/Dante.jpg" },
        { name: "Morgana", house:"Chale 20 - Hécate", st: 80, def: 13, abi: "Ilusão", desc: "Ilusão da bandeira.", img: "/assets/Morgana.jpg" },
        { name: "Baco", house: "Chale 12 - Dionísio", st: 120, def: 12, abi: "Vinho", desc: "Causa tontura no alvo.", img: "/assets/Baco.jpg" },
        { name: "Medeia", house: "Chale 20 - Hécate", st: 85, def: 14, abi: "Névoa", desc: "Esconde um aliado do mapa.", img: "/assets/Medeia.jpg" }
    ];

    function createCard(npc) {
        const isAfrodite = npc.house.includes("Afrodite") ? "afrodite-text" : "";
        return `
            <div class="npc-card" data-max-st="${npc.st}">
                <span class="st-max-label">MAX: ${npc.st}</span>
                <div class="npc-header">
                    <div class="npc-img-container"><img src="${npc.img}" onerror="this.src='https://via.placeholder.com/80/grey/white?text=?'"></div>
                    <div>
                        <span class="npc-name">${npc.name}</span>
                        <span class="house-label ${isAfrodite}">${npc.house}</span>
                        <span style="font-size:0.65rem; color:var(--blue-greek); font-weight:bold;">🛡️ DEF: ${npc.def}</span>
                    </div>
                </div>
                <div class="stamina-ui">
                    <button class="btn-st" onclick="updateST(this, -10)">-</button>
                    <span class="st-value">${npc.st}</span>
                    <button class="btn-st" onclick="updateST(this, 10)">+</button>
                </div>
                <button class="btn-respawn" onclick="respawn(this)">RENASCER (20%)</button>
                <div class="ability-box">
                    <div class="abi-title">✨ ${npc.abi}</div>
                    <div class="abi-desc">${npc.desc}</div>
                </div>
            </div>
        `;
    }

    document.getElementById('blue-grid').innerHTML = blueNPCs.map(createCard).join('');
    document.getElementById('red-grid').innerHTML = redNPCs.map(createCard).join('');

    function askPassword(mode) {
        const pass = prompt("Digite o código:");
        if (pass === SENHAS[mode]) {
            document.getElementById('lock-screen').style.display = 'none';
            document.getElementById('game-content').style.display = 'block';
            document.body.classList.add('unlocked');
            if(mode === 'blue') document.getElementById('col-red').classList.add('hidden');
            if(mode === 'red') document.getElementById('col-blue').classList.add('hidden');
            window.scrollTo(0,0);
        } else if (pass !== null) {
            alert("A Névoa rejeitou seu acesso.");
        }
    }

    function updateST(btn, val) {
        const display = btn.parentElement.querySelector('.st-value');
        const card = btn.closest('.npc-card');
        let current = parseInt(display.innerText) + val;
        if (current <= 0) { current = 0; card.classList.add('paralyzed'); }
        else { card.classList.remove('paralyzed'); }
        display.innerText = current;
    }

    function respawn(btn) {
        const card = btn.closest('.npc-card');
        const display = card.querySelector('.st-value');
        display.innerText = Math.floor(parseInt(card.getAttribute('data-max-st')) * 0.2);
        card.classList.remove('paralyzed');
    }