(function () {
  'use strict';

  const WIDTH = 800;
  const HEIGHT = 600;
  const EXPORT_WIDTH = 1600;
  const EXPORT_HEIGHT = 1200;
  const palette = [
    { name: 'Rot', value: '#FF5A5F' },
    { name: 'Orange', value: '#FF9F1C' },
    { name: 'Gelb', value: '#FFD93D', check: '#3D405B' },
    { name: 'Grün', value: '#4CC96B' },
    { name: 'Türkis', value: '#2EC4B6' },
    { name: 'Blau', value: '#4D96FF' },
    { name: 'Lila', value: '#9B5DE5' },
    { name: 'Rosa', value: '#FF70B7' },
    { name: 'Braun', value: '#A96B45' },
    { name: 'Schwarz', value: '#3D405B' },
    { name: 'Weiß', value: '#FFFFFF', check: '#3D405B' }
  ];

  const motifs = window.KIDS_DRAW_MOTIFS || [];
  const elements = {
    board: document.getElementById('drawing-board'),
    coloringLayer: document.getElementById('coloring-layer'),
    paintLayer: document.getElementById('paint-layer'),
    motifList: document.getElementById('motif-list'),
    palette: document.getElementById('color-palette'),
    undoButton: document.getElementById('undo-button'),
    saveButton: document.getElementById('save-button'),
    toast: document.getElementById('toast')
  };

  const state = {
    currentMotifId: null,
    selectedColor: palette[0].value,
    tool: 'fill',
    motifStates: new Map(),
    activeStroke: null,
    activePointerId: null,
    isSaving: false
  };

  let toastTimer = null;

  function getMotif(id) {
    return motifs.find((motif) => motif.id === id);
  }

  function getCurrentMotifState() {
    if (!state.motifStates.has(state.currentMotifId)) {
      state.motifStates.set(state.currentMotifId, {
        regionColors: Object.create(null),
        strokes: [],
        actions: []
      });
    }
    return state.motifStates.get(state.currentMotifId);
  }

  function buildPalette() {
    const fragment = document.createDocumentFragment();
    palette.forEach((color) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'color-button';
      button.dataset.color = color.value;
      button.style.setProperty('--swatch', color.value);
      button.style.setProperty('--check-color', color.check || '#FFFFFF');
      button.setAttribute('aria-label', color.name);
      button.setAttribute('aria-pressed', 'false');
      button.title = color.name;
      fragment.appendChild(button);
    });
    elements.palette.appendChild(fragment);
  }

  function buildMotifPicker() {
    const fragment = document.createDocumentFragment();
    motifs.forEach((motif) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'motif-card';
      button.dataset.motif = motif.id;
      button.setAttribute('aria-label', `Motiv ${motif.name}`);
      button.setAttribute('aria-pressed', 'false');
      button.innerHTML = `
        <span class="motif-thumbnail" aria-hidden="true">
          <svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">${motif.svg}</svg>
        </span>
        <span class="motif-name">${motif.name}</span>
      `;
      fragment.appendChild(button);
    });
    elements.motifList.appendChild(fragment);
  }

  function prepareRegions() {
    elements.coloringLayer.querySelectorAll('.region').forEach((region) => {
      region.dataset.defaultFill = region.getAttribute('fill') || '#FFFFFF';
      region.setAttribute('role', 'button');
      region.setAttribute('aria-label', region.dataset.label || 'Fläche ausmalen');
      region.setAttribute('tabindex', state.tool === 'fill' ? '0' : '-1');
    });
  }

  function applyRegionColors() {
    const motifState = getCurrentMotifState();
    elements.coloringLayer.querySelectorAll('.region').forEach((region) => {
      const id = region.dataset.region;
      region.setAttribute('fill', motifState.regionColors[id] || region.dataset.defaultFill);
    });
  }

  function selectMotif(id) {
    const motif = getMotif(id);
    if (!motif) {
      return;
    }
    state.activeStroke = null;
    state.activePointerId = null;
    state.currentMotifId = id;
    elements.coloringLayer.innerHTML = motif.svg;
    elements.coloringLayer.setAttribute('aria-label', `Ausmalbild ${motif.name}`);
    elements.motifList.querySelectorAll('.motif-card').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.motif === id));
    });
    prepareRegions();
    applyRegionColors();
    redrawCanvas();
    updateUndoButton();
  }

  function selectColor(color) {
    state.selectedColor = color;
    if (state.tool === 'eraser') {
      setTool('fill');
    }
    elements.palette.querySelectorAll('.color-button').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.color === color));
    });
  }

  function setTool(tool) {
    if (!['fill', 'brush', 'eraser'].includes(tool)) {
      return;
    }
    state.tool = tool;
    elements.board.dataset.tool = tool;
    document.querySelectorAll('.tool-button').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.tool === tool));
    });
    elements.coloringLayer.querySelectorAll('.region').forEach((region) => {
      region.setAttribute('tabindex', tool === 'fill' ? '0' : '-1');
    });
  }

  function fillRegion(region) {
    if (state.tool !== 'fill' || !region || !region.dataset.region) {
      return;
    }
    const motifState = getCurrentMotifState();
    const id = region.dataset.region;
    const previousColor = region.getAttribute('fill') || region.dataset.defaultFill;
    if (previousColor.toLowerCase() === state.selectedColor.toLowerCase()) {
      return;
    }
    motifState.regionColors[id] = state.selectedColor;
    motifState.actions.push({
      type: 'fill',
      regionId: id,
      previousColor
    });
    region.setAttribute('fill', state.selectedColor);
    updateUndoButton();
  }

  function updateUndoButton() {
    const motifState = state.motifStates.get(state.currentMotifId);
    elements.undoButton.disabled = !motifState || motifState.actions.length === 0;
  }

  function undo() {
    const motifState = getCurrentMotifState();
    const action = motifState.actions.pop();
    if (!action) {
      updateUndoButton();
      return;
    }
    if (action.type === 'fill') {
      motifState.regionColors[action.regionId] = action.previousColor;
      applyRegionColors();
    }
    if (action.type === 'stroke') {
      const index = motifState.strokes.indexOf(action.stroke);
      if (index >= 0) {
        motifState.strokes.splice(index, 1);
      }
      redrawCanvas();
    }
    updateUndoButton();
  }

  function prepareContext(canvas) {
    const context = canvas.getContext('2d');
    context.setTransform(canvas.width / WIDTH, 0, 0, canvas.height / HEIGHT, 0, 0);
    context.lineCap = 'round';
    context.lineJoin = 'round';
    return context;
  }

  function drawStroke(context, stroke) {
    if (!stroke.points.length) {
      return;
    }
    context.save();
    context.globalCompositeOperation = stroke.tool === 'eraser' ? 'destination-out' : 'source-over';
    context.strokeStyle = stroke.color;
    context.fillStyle = stroke.color;
    context.lineWidth = stroke.size;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    if (stroke.points.length === 1) {
      const point = stroke.points[0];
      context.beginPath();
      context.arc(point.x, point.y, stroke.size / 2, 0, Math.PI * 2);
      context.fill();
    } else {
      context.beginPath();
      context.moveTo(stroke.points[0].x, stroke.points[0].y);
      stroke.points.slice(1).forEach((point) => context.lineTo(point.x, point.y));
      context.stroke();
    }
    context.restore();
  }

  function drawSegment(context, stroke, from, to) {
    context.save();
    context.globalCompositeOperation = stroke.tool === 'eraser' ? 'destination-out' : 'source-over';
    context.strokeStyle = stroke.color;
    context.lineWidth = stroke.size;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.beginPath();
    context.moveTo(from.x, from.y);
    context.lineTo(to.x, to.y);
    context.stroke();
    context.restore();
  }

  function redrawCanvas() {
    const canvas = elements.paintLayer;
    const context = canvas.getContext('2d');
    context.save();
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.restore();
    context.setTransform(canvas.width / WIDTH, 0, 0, canvas.height / HEIGHT, 0, 0);
    const motifState = state.motifStates.get(state.currentMotifId);
    if (motifState) {
      motifState.strokes.forEach((stroke) => drawStroke(context, stroke));
    }
    if (state.activeStroke) {
      drawStroke(context, state.activeStroke);
    }
  }

  function resizeCanvas() {
    const rectangle = elements.paintLayer.getBoundingClientRect();
    if (!rectangle.width || !rectangle.height) {
      return;
    }
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(rectangle.width * ratio));
    const height = Math.max(1, Math.round(rectangle.height * ratio));
    if (elements.paintLayer.width !== width || elements.paintLayer.height !== height) {
      elements.paintLayer.width = width;
      elements.paintLayer.height = height;
    }
    redrawCanvas();
  }

  function pointFromEvent(event) {
    const rectangle = elements.paintLayer.getBoundingClientRect();
    const x = ((event.clientX - rectangle.left) / rectangle.width) * WIDTH;
    const y = ((event.clientY - rectangle.top) / rectangle.height) * HEIGHT;
    return {
      x: Math.max(0, Math.min(WIDTH, x)),
      y: Math.max(0, Math.min(HEIGHT, y))
    };
  }

  function appendPoint(event) {
    const stroke = state.activeStroke;
    if (!stroke) {
      return;
    }
    const point = pointFromEvent(event);
    const previous = stroke.points[stroke.points.length - 1];
    const distance = Math.hypot(point.x - previous.x, point.y - previous.y);
    if (distance < 1.5) {
      return;
    }
    const context = elements.paintLayer.getContext('2d');
    drawSegment(context, stroke, previous, point);
    stroke.points.push(point);
  }

  function handlePointerDown(event) {
    if (state.tool === 'fill' || !event.isPrimary || event.button !== 0 || state.activeStroke) {
      return;
    }
    event.preventDefault();
    const point = pointFromEvent(event);
    state.activePointerId = event.pointerId;
    state.activeStroke = {
      tool: state.tool,
      color: state.tool === 'eraser' ? '#000000' : state.selectedColor,
      size: state.tool === 'eraser' ? 46 : 20,
      points: [point]
    };
    elements.paintLayer.setPointerCapture(event.pointerId);
    drawStroke(elements.paintLayer.getContext('2d'), state.activeStroke);
  }

  function handlePointerMove(event) {
    if (!state.activeStroke || event.pointerId !== state.activePointerId) {
      return;
    }
    event.preventDefault();
    const events = typeof event.getCoalescedEvents === 'function' ? event.getCoalescedEvents() : [event];
    (events.length ? events : [event]).forEach(appendPoint);
  }

  function finishStroke(event) {
    if (!state.activeStroke || event.pointerId !== state.activePointerId) {
      return;
    }
    event.preventDefault();
    appendPoint(event);
    const finishedStroke = state.activeStroke;
    const motifState = getCurrentMotifState();
    motifState.strokes.push(finishedStroke);
    motifState.actions.push({ type: 'stroke', stroke: finishedStroke });
    state.activeStroke = null;
    state.activePointerId = null;
    if (elements.paintLayer.hasPointerCapture(event.pointerId)) {
      elements.paintLayer.releasePointerCapture(event.pointerId);
    }
    updateUndoButton();
  }

  function cancelStroke(event) {
    if (!state.activeStroke || event.pointerId !== state.activePointerId) {
      return;
    }
    state.activeStroke = null;
    state.activePointerId = null;
    redrawCanvas();
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    elements.toast.textContent = message;
    elements.toast.classList.add('visible');
    toastTimer = window.setTimeout(() => elements.toast.classList.remove('visible'), 2400);
  }

  function loadSvgImage(source) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      const url = URL.createObjectURL(new Blob([source], { type: 'image/svg+xml;charset=utf-8' }));
      image.onload = () => {
        URL.revokeObjectURL(url);
        resolve(image);
      };
      image.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Das SVG-Bild konnte nicht geladen werden.'));
      };
      image.src = url;
    });
  }

  async function saveImage() {
    if (state.isSaving) {
      return;
    }
    state.isSaving = true;
    elements.saveButton.disabled = true;
    try {
      const svgClone = elements.coloringLayer.cloneNode(true);
      svgClone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      svgClone.setAttribute('width', String(EXPORT_WIDTH));
      svgClone.setAttribute('height', String(EXPORT_HEIGHT));
      svgClone.removeAttribute('role');
      svgClone.removeAttribute('aria-label');
      svgClone.querySelectorAll('.region').forEach((region) => {
        region.removeAttribute('role');
        region.removeAttribute('tabindex');
        region.removeAttribute('aria-label');
      });
      const source = new XMLSerializer().serializeToString(svgClone);
      const image = await loadSvgImage(source);
      const exportCanvas = document.createElement('canvas');
      exportCanvas.width = EXPORT_WIDTH;
      exportCanvas.height = EXPORT_HEIGHT;
      const exportContext = exportCanvas.getContext('2d');
      exportContext.fillStyle = '#FFFFFF';
      exportContext.fillRect(0, 0, EXPORT_WIDTH, EXPORT_HEIGHT);
      exportContext.drawImage(image, 0, 0, EXPORT_WIDTH, EXPORT_HEIGHT);

      const strokeCanvas = document.createElement('canvas');
      strokeCanvas.width = EXPORT_WIDTH;
      strokeCanvas.height = EXPORT_HEIGHT;
      const strokeContext = prepareContext(strokeCanvas);
      getCurrentMotifState().strokes.forEach((stroke) => drawStroke(strokeContext, stroke));
      exportContext.drawImage(strokeCanvas, 0, 0);

      const blob = await new Promise((resolve, reject) => {
        exportCanvas.toBlob((result) => {
          if (result) {
            resolve(result);
          } else {
            reject(new Error('Das PNG-Bild konnte nicht erstellt werden.'));
          }
        }, 'image/png');
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `kidsdrawapp-${state.currentMotifId}.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast('Dein Bild ist fertig! 🎉');
    } catch (error) {
      console.error('KidsDrawApp: Speichern fehlgeschlagen', error);
      showToast('Speichern hat leider nicht geklappt.');
    } finally {
      state.isSaving = false;
      elements.saveButton.disabled = false;
    }
  }

  function bindEvents() {
    elements.motifList.addEventListener('click', (event) => {
      const button = event.target.closest('.motif-card');
      if (button) {
        selectMotif(button.dataset.motif);
      }
    });
    elements.palette.addEventListener('click', (event) => {
      const button = event.target.closest('.color-button');
      if (button) {
        selectColor(button.dataset.color);
      }
    });
    document.querySelector('.tool-list').addEventListener('click', (event) => {
      const button = event.target.closest('.tool-button');
      if (button) {
        setTool(button.dataset.tool);
      }
    });
    elements.undoButton.addEventListener('click', undo);
    elements.saveButton.addEventListener('click', saveImage);
    elements.coloringLayer.addEventListener('click', (event) => {
      fillRegion(event.target.closest('.region'));
    });
    elements.coloringLayer.addEventListener('keydown', (event) => {
      if ((event.key === 'Enter' || event.key === ' ') && event.target.classList.contains('region')) {
        event.preventDefault();
        fillRegion(event.target);
      }
    });
    elements.paintLayer.addEventListener('pointerdown', handlePointerDown);
    elements.paintLayer.addEventListener('pointermove', handlePointerMove);
    elements.paintLayer.addEventListener('pointerup', finishStroke);
    elements.paintLayer.addEventListener('pointercancel', cancelStroke);
    elements.paintLayer.addEventListener('lostpointercapture', cancelStroke);
    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(resizeCanvas);
      observer.observe(elements.board);
    } else {
      window.addEventListener('resize', resizeCanvas);
    }
  }

  function initialize() {
    if (!motifs.length) {
      showToast('Die Motive konnten nicht geladen werden.');
      elements.saveButton.disabled = true;
      return;
    }
    buildPalette();
    buildMotifPicker();
    bindEvents();
    selectColor(state.selectedColor);
    setTool(state.tool);
    selectMotif(motifs[0].id);
    resizeCanvas();
  }

  initialize();
})();
