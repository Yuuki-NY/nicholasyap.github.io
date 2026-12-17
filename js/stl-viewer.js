/* ── THREE.JS STL VIEWER MODULE ── */

export class STLViewer {
  constructor(containerId, canvasId, overlayId, controlsId, infoId, hintId) {
    this.container = document.getElementById(containerId);
    this.canvas    = document.getElementById(canvasId);
    this.overlay   = document.getElementById(overlayId);
    this.controls  = document.getElementById(controlsId);
    this.infoEl    = document.getElementById(infoId);
    this.hintEl    = document.getElementById(hintId);

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.mesh = null;
    this.animId = null;
    this.wireframe = false;
    this.flatShading = false;
  }

  mount(stlUrl) {
    this.dispose();
    if (!stlUrl || !window.THREE) return;

    const width = this.container.clientWidth || 640;
    const height = this.container.clientHeight || 300;

    this.scene = new window.THREE.Scene();
    this.camera = new window.THREE.PerspectiveCamera(45, width / height, 0.1, 2000);
    this.camera.position.set(0, 0, 120);

    this.renderer = new window.THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: true });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const ambient = new window.THREE.AmbientLight(0xffffff, 0.8);
    const dirLight = new window.THREE.DirectionalLight(0xffffff, 0.9);
    dirLight.position.set(60, 80, 100);
    this.scene.add(ambient, dirLight);

    if (this.overlay) {
      this.overlay.style.display = 'flex';
    }

    fetch(stlUrl)
      .then((res) => {
        if (!res.ok) throw new Error('STL fetch failed');
        return res.arrayBuffer();
      })
      .then((buffer) => {
        const geometry = this._parseSTL(buffer);
        geometry.computeVertexNormals();
        geometry.center();

        const material = new window.THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          roughness: 0.45,
          metalness: 0.15,
          wireframe: this.wireframe,
          flatShading: this.flatShading
        });

        this.mesh = new window.THREE.Mesh(geometry, material);
        this.scene.add(this.mesh);

        if (this.overlay) this.overlay.style.display = 'none';
        if (this.controls) this.controls.style.display = 'flex';
        if (this.infoEl) {
          this.infoEl.style.display = 'block';
          this.infoEl.textContent = stlUrl.split('/').pop();
        }
        if (this.hintEl) this.hintEl.style.display = 'block';

        this._bindEvents();
        this._animate();
      })
      .catch(() => {
        if (this.overlay) {
          this.overlay.innerHTML = '<div class="stl-viewer__overlay-text">STL unavailable in preview</div>';
        }
      });
  }

  _parseSTL(buffer) {
    const view = new DataView(buffer);
    const triCount = view.getUint32(80, true);
    const expectedSize = 84 + triCount * 50;
    const positions = [];

    if (buffer.byteLength === expectedSize && triCount > 0) {
      let offset = 84;
      for (let i = 0; i < triCount; i++) {
        offset += 12; // normal
        for (let v = 0; v < 3; v++) {
          positions.push(
            view.getFloat32(offset, true),
            view.getFloat32(offset + 4, true),
            view.getFloat32(offset + 8, true)
          );
          offset += 12;
        }
        offset += 2; // attribute byte count
      }
    } else {
      const text = new TextDecoder().decode(buffer);
      const regex = /vertex\s+([\d.eE+-]+)\s+([\d.eE+-]+)\s+([\d.eE+-]+)/g;
      let match;
      while ((match = regex.exec(text)) !== null) {
        positions.push(parseFloat(match[1]), parseFloat(match[2]), parseFloat(match[3]));
      }
    }

    const geom = new window.THREE.BufferGeometry();
    geom.setAttribute('position', new window.THREE.Float32BufferAttribute(positions, 3));
    return geom;
  }

  _bindEvents() {
    let dragging = false;
    let prevX = 0;
    let prevY = 0;

    this.onPointerDown = (e) => {
      dragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    this.onPointerMove = (e) => {
      if (!dragging || !this.mesh) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      this.mesh.rotation.y += dx * 0.01;
      this.mesh.rotation.x += dy * 0.01;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    this.onPointerUp = () => {
      dragging = false;
    };

    this.onWheel = (e) => {
      e.preventDefault();
      this.camera.position.z = Math.max(25, Math.min(350, this.camera.position.z + e.deltaY * 0.08));
    };

    this.canvas.addEventListener('pointerdown', this.onPointerDown);
    window.addEventListener('pointermove', this.onPointerMove);
    window.addEventListener('pointerup', this.onPointerUp);
    this.canvas.addEventListener('wheel', this.onWheel, { passive: false });

    const btnReset = document.getElementById('stl-btn-reset');
    const btnWire = document.getElementById('stl-btn-wire');
    const btnFlat = document.getElementById('stl-btn-flat');

    if (btnReset) {
      btnReset.onclick = () => {
        if (this.mesh) {
          this.mesh.rotation.set(0, 0, 0);
        }
        this.camera.position.set(0, 0, 120);
      };
    }

    if (btnWire) {
      btnWire.onclick = () => {
        this.wireframe = !this.wireframe;
        if (this.mesh) this.mesh.material.wireframe = this.wireframe;
      };
    }

    if (btnFlat) {
      btnFlat.onclick = () => {
        this.flatShading = !this.flatShading;
        if (this.mesh) {
          this.mesh.material.flatShading = this.flatShading;
          this.mesh.material.needsUpdate = true;
        }
      };
    }
  }

  _animate() {
    this.animId = requestAnimationFrame(() => this._animate());
    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
    }
  }

  dispose() {
    if (this.animId) cancelAnimationFrame(this.animId);
    this.animId = null;
    if (this.canvas && this.onPointerDown) {
      this.canvas.removeEventListener('pointerdown', this.onPointerDown);
      this.canvas.removeEventListener('wheel', this.onWheel);
    }
    if (this.onPointerMove) window.removeEventListener('pointermove', this.onPointerMove);
    if (this.onPointerUp) window.removeEventListener('pointerup', this.onPointerUp);
  }
}