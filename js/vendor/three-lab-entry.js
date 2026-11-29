// Build entry for js/vendor/three-lab.min.js. It lists the only Three.js members the 3D lab uses,
// so the bundle stays small. Rebuild (from the repo root) with:
//   npm i three@0.180.0 && npx esbuild js/vendor/three-lab-entry.js --bundle --format=esm --minify --target=es2020 --legal-comments=none --outfile=js/vendor/three-lab.min.js
export {
  ACESFilmicToneMapping, BoxGeometry, CanvasTexture, Color, ConeGeometry, CylinderGeometry,
  DirectionalLight, DoubleSide, Fog, GridHelper, Group, HemisphereLight, MathUtils, Mesh,
  MeshBasicMaterial, MeshStandardMaterial, PCFSoftShadowMap, PMREMGenerator, PerspectiveCamera,
  Plane, PlaneGeometry, PointLight, Raycaster, SRGBColorSpace, Scene, SphereGeometry, Vector2,
  Vector3, WebGLRenderer
} from "three";
export { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
export { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
