const frases = [
    "Te amo Geraldinecita 💗",
    "Eres mi vida entera 💫",
    "Me fascina tu voz 🥹",
    "Quiero poder volver a abrazarte 🫶🏽",
    "Voy a conquistarte 💞",
    "Eres mi mundo 🌎"
];

function iniciarExperiencia() {
    document.getElementById('btn-caja').style.display = 'none';
    document.getElementById('contenedor-3d').classList.remove('oculto');
    document.getElementById('contenedor-musica').classList.remove('oculto');
    
    let indice = 0;
    const divTexto = document.getElementById('texto-flotante');
    divTexto.innerText = frases[0];
    setInterval(() => {
        indice = (indice + 1) % frases.length;
        divTexto.innerText = frases[indice];
    }, 3000);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.getElementById('contenedor-3d').appendChild(renderer.domElement);

    const luz = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(luz);

    const geometry = new THREE.SphereGeometry(1, 64, 64);
    const textureLoader = new THREE.TextureLoader();
    const earthTexture = textureLoader.load('tierra.jpg'); 
    const material = new THREE.MeshStandardMaterial({ map: earthTexture });
    const earth = new THREE.Mesh(geometry, material);
    scene.add(earth);

    camera.position.z = 3;

    function animate() {
        requestAnimationFrame(animate);
        earth.rotation.y += 0.005;
        renderer.render(scene, camera);
    }
    animate();
}
