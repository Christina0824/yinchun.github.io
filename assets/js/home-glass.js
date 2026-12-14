(() => {
  const canvas = document.querySelector('.flow-preview__glass');
  const homepage = canvas?.closest('.flow-preview');
  if (!homepage) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 40rem)');
  if (reducedMotion.matches) return;

  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: false });
  if (!gl) return;

  const vertexSource = `
    attribute vec2 position;
    varying vec2 point;
    void main() {
      point = vec2(position.x + 1.0, 1.0 - position.y) * 0.5;
      gl_Position = vec4(position, 0.0, 1.0);
    }
  `;

  const fragmentSource = `
    precision mediump float;
    varying vec2 point;
    uniform sampler2D glass;
    uniform vec2 coverScale;
    uniform vec2 coverOffset;
    uniform float aspect;
    uniform float time;
    uniform vec4 pulses[8];

    float backdropShade(float x) {
      return mix(0.98, 0.79, smoothstep(0.04, 0.58, x))
        - 0.30 * clamp((x - 0.58) / 0.42, 0.0, 1.0);
    }

    void main() {
      float mask = smoothstep(0.0, 0.045, point.y)
        * (1.0 - smoothstep(0.955, 1.0, point.y));
      if (mask < 0.002) {
        gl_FragColor = vec4(0.0);
        return;
      }

      vec2 distanceScale = vec2(aspect, 1.0);
      vec2 drift = vec2(0.86 + sin(time * 0.47) * 0.08, 0.44 + cos(time * 0.39) * 0.13);
      vec2 fromDrift = (point - drift) * distanceScale;
      float idle = exp(-dot(fromDrift, fromDrift) * 19.0) * smoothstep(0.49, 0.68, point.x);
      vec2 refractBy = vec2(sin(time * 0.8 + point.y * 12.0), cos(time * 0.66 + point.x * 8.0)) * idle * 0.003;
      float light = idle * 0.062;
      float opacity = idle * 0.46;

      for (int i = 0; i < 8; i++) {
        vec4 pulse = pulses[i];
        float life = clamp(1.0 - pulse.z / 1.65, 0.0, 1.0) * pulse.w;
        if (life <= 0.0) continue;
        vec2 delta = (point - pulse.xy) * distanceScale;
        float distance = length(delta);
        float front = distance - (0.035 + pulse.z * 0.23);
        float band = front * 25.0;
        float lens = exp(-band * band) * life;
        float wave = sin(front * 108.0);
        refractBy += (delta / max(distance, 0.001)) / distanceScale * wave * lens * 0.036;
        light += (0.16 + 0.13 * wave) * lens;
        opacity += lens * 0.86;
      }

      vec2 samplePoint = coverOffset + clamp(point + refractBy, 0.0, 1.0) * coverScale;
      vec3 base = texture2D(glass, samplePoint).rgb;
      vec3 shade = vec3(0.035, 0.122, 0.145);
      vec3 highlight = vec3(0.38, 0.87, 0.80);
      vec3 color = mix(base, shade, backdropShade(point.x)) + highlight * light;
      gl_FragColor = vec4(color, min(opacity, 0.92) * mask);
    }
  `;

  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
  }

  const vertex = compile(gl.VERTEX_SHADER, vertexSource);
  const fragment = compile(gl.FRAGMENT_SHADER, fragmentSource);
  if (!vertex || !fragment) return;

  const program = gl.createProgram();
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

  gl.useProgram(program);
  const vertices = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vertices);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'position');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.uniform1i(gl.getUniformLocation(program, 'glass'), 0);

  const uniforms = Object.fromEntries(
    ['coverScale', 'coverOffset', 'aspect', 'time', 'pulses[0]'].map(name => [name, gl.getUniformLocation(program, name)])
  );
  const pulseValues = new Float32Array(32);
  const pulses = [];
  const photo = new Image();
  let ready = false;
  let visible = false;
  let frame = 0;
  let lastDraw = -Infinity;
  let pointer;
  let width;
  let height;

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!ready || !width || !height) return;
    const resolution = Math.min(window.devicePixelRatio || 1, narrow.matches ? 1 : 1.2, 1280 / width);
    canvas.width = Math.round(width * resolution);
    canvas.height = Math.round(height * resolution);
    gl.viewport(0, 0, canvas.width, canvas.height);
    const cover = Math.max(width / photo.naturalWidth, height / photo.naturalHeight);
    const x = width / (photo.naturalWidth * cover);
    const y = height / (photo.naturalHeight * cover);
    gl.uniform2f(uniforms.coverScale, x, y);
    gl.uniform2f(uniforms.coverOffset, (1 - x) * (narrow.matches ? 0.69 : 0.5), (1 - y) * 0.5);
    gl.uniform1f(uniforms.aspect, width / height);
  }

  function draw(now) {
    frame = requestAnimationFrame(draw);
    while (pulses.length && now - pulses[0].time > 1650) pulses.shift();
    if (now - lastDraw < (pulses.length ? 14 : 33)) return;
    lastDraw = now;
    pulseValues.fill(0);
    pulses.forEach((pulse, index) => {
      pulseValues.set([pulse.x, pulse.y, Math.max(0, now - pulse.time) / 1000, pulse.strength], index * 4);
    });
    gl.uniform4fv(uniforms['pulses[0]'], pulseValues);
    gl.uniform1f(uniforms.time, (now % 120000) / 1000);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function sync() {
    const active = ready && visible && !document.hidden && !reducedMotion.matches;
    canvas.classList.toggle('is-active', active);
    if (active && !frame) frame = requestAnimationFrame(draw);
    if (!active && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
      pointer = undefined;
      pulses.length = 0;
    }
  }

  function isGlass(event) {
    const bounds = homepage.getBoundingClientRect();
    return frame && width && height
      && event.clientY >= bounds.top && event.clientY <= bounds.bottom
      && !event.target.closest('.masthead, .page__footer, a, button, input, img, h1, h2, p, dl, .flow-preview__name');
  }

  function addPulse(event, strength) {
    if (pulses.length === 8) pulses.shift();
    pulses.push({ x: event.clientX / width, y: event.clientY / height, time: performance.now(), strength });
  }

  document.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || !isGlass(event)) return;
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, time: performance.now(), moved: false };
    if (event.pointerType !== 'touch') addPulse(event, 1);
  }, { passive: true });

  document.addEventListener('pointermove', event => {
    if (!pointer || pointer.id !== event.pointerId) return;
    const distance = Math.hypot(event.clientX - pointer.x, event.clientY - pointer.y);
    if (event.pointerType === 'touch') {
      if (distance > 9) pointer.moved = true;
      return;
    }
    if (distance < 20 || performance.now() - pointer.time < 65 || !isGlass(event)) return;
    addPulse(event, Math.min(0.65, 0.42 + distance / 500));
    pointer = { ...pointer, x: event.clientX, y: event.clientY, time: performance.now() };
  }, { passive: true });

  function endPointer(event) {
    if (!pointer || pointer.id !== event.pointerId) return;
    if (event.type === 'pointerup' && event.pointerType === 'touch' && !pointer.moved
      && Math.hypot(event.clientX - pointer.x, event.clientY - pointer.y) <= 9 && isGlass(event)) {
      addPulse(event, 1);
    }
    pointer = undefined;
  }

  document.addEventListener('pointerup', endPointer, { passive: true });
  document.addEventListener('pointercancel', endPointer, { passive: true });
  document.addEventListener('visibilitychange', sync);
  reducedMotion.addEventListener('change', sync);
  window.addEventListener('resize', resize, { passive: true });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(homepage);

  canvas.addEventListener('webglcontextlost', () => {
    ready = false;
    sync();
  });
  photo.addEventListener('load', () => {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, photo);
    ready = true;
    resize();
    sync();
  });
  photo.src = canvas.dataset.texture;
})();
