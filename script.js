const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(60, window.innerWidth/window.innerHeight, 0.1, 100);
camera.position.set(2,2,2);

// Renderer with clipping ENABLED
const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.localClippingEnabled = true;
document.body.appendChild(renderer.domElement);

// Controls
new THREE.OrbitControls(camera, renderer.domElement);

// Unit cell cube
const cube = new THREE.Mesh(
  new THREE.BoxGeometry(1,1,1),
  new THREE.MeshBasicMaterial({color:0x000000, wireframe:true})
);
scene.add(cube);

// --- CLIPPING PLANES (unit cell boundaries) ---
const planes = [
  new THREE.Plane(new THREE.Vector3( 1, 0, 0), 0.5),
  new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0.5),
  new THREE.Plane(new THREE.Vector3( 0, 1, 0), 0.5),
  new THREE.Plane(new THREE.Vector3( 0,-1, 0), 0.5),
  new THREE.Plane(new THREE.Vector3( 0, 0, 1), 0.5),
  new THREE.Plane(new THREE.Vector3( 0, 0,-1), 0.5)
];

// Atom material (SOLID + CLIPPED)
const atomMat = new THREE.MeshPhongMaterial({
  color: 0x1f77ff,
  clippingPlanes: planes,
  clipShadows: true
});
const atomGeo = new THREE.SphereGeometry(0.15, 48, 48);

// FCC positions (corner + face centers)
const positions = [
  // corners
  [0,0,0],[1,0,0],[0,1,0],[0,0,1],
  [1,1,0],[1,0,1],[0,1,1],[1,1,1],
  // face centers
  [0.5,0.5,0],[0.5,0.5,1],
  [0.5,0,0.5],[0.5,1,0.5],
  [0,0.5,0.5],[1,0.5,0.5]
];

// Add atoms
positions.forEach(p=>{
  const atom = new THREE.Mesh(atomGeo, atomMat);
  atom.position.set(p[0]-0.5, p[1]-0.5, p[2]-0.5);
  scene.add(atom);
});

// Lighting
scene.add(new THREE.AmbientLight(0xffffff,0.5));
const light = new THREE.DirectionalLight(0xffffff,0.7);
light.position.set(3,3,3);
scene.add(light);

// Animate
function animate(){
  requestAnimationFrame(animate);
  renderer.render(scene,camera);
}
animate();
