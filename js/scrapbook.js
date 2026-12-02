/* ====================================================
   SCRAPBOOK — public Supabase doodle gallery and canvas
   ==================================================== */

(() => {
  const dialog = document.getElementById('scrapbook-dialog');
  const canvas = document.getElementById('draw-canvas');
  const grid = document.getElementById('scrapbook-grid');
  const status = document.getElementById('scrapbook-status');
  const error = document.getElementById('scrapbook-error');
  const artistInput = document.getElementById('scrapbook-artist');
  const sendButton = document.getElementById('canvas-send');

  if (!dialog || !canvas || !grid || !status || !error || !artistInput || !sendButton) return;

  const SUPABASE_URL = 'https://pxkrfxpcgbupzwqxwyib.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_hmgef6o9xORal833xFQNJw_SQbDJewo';
  const BUCKET = 'scrapbook-doodles';
  const TABLE = 'scrapbook_doodles';
  const MAX_IMAGE_BYTES = 512 * 1024;
  const client = window.supabase?.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
  const context = canvas.getContext('2d');

  let drawing = false;
  let hasDrawn = false;
  let brushColor = '#f40c3f';
  let brushSize = 6;
  let initialLoadComplete = false;
  const pendingDoodles = [];
  const knownDoodleIds = new Set();

  const setError = (message) => {
    error.textContent = message;
    error.hidden = !message;
  };

  const fillPaper = () => {
    context.save();
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.fillStyle = '#fffefa';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.restore();
    context.setTransform(window.devicePixelRatio || 1, 0, 0, window.devicePixelRatio || 1, 0, 0);
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.strokeStyle = brushColor;
    context.lineWidth = brushSize;
  };

  const resizeCanvas = () => {
    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;

    const previous = document.createElement('canvas');
    previous.width = canvas.width;
    previous.height = canvas.height;
    if (previous.width && previous.height) {
      previous.getContext('2d').drawImage(canvas, 0, 0);
    }

    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(bounds.width * ratio);
    canvas.height = Math.round(bounds.height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.fillStyle = '#fffefa';
    context.fillRect(0, 0, bounds.width, bounds.height);
    if (previous.width && previous.height) {
      context.drawImage(previous, 0, 0, previous.width, previous.height, 0, 0, bounds.width, bounds.height);
    }
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.strokeStyle = brushColor;
    context.lineWidth = brushSize;
  };

  const pointFromEvent = (event) => {
    const bounds = canvas.getBoundingClientRect();
    return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
  };

  canvas.addEventListener('pointerdown', (event) => {
    drawing = true;
    canvas.setPointerCapture(event.pointerId);
    const point = pointFromEvent(event);
    context.beginPath();
    context.arc(point.x, point.y, brushSize / 2, 0, Math.PI * 2);
    context.fillStyle = brushColor;
    context.fill();
    context.beginPath();
    context.moveTo(point.x, point.y);
    hasDrawn = true;
  });

  canvas.addEventListener('pointermove', (event) => {
    if (!drawing) return;
    const point = pointFromEvent(event);
    context.strokeStyle = brushColor;
    context.lineWidth = brushSize;
    context.lineTo(point.x, point.y);
    context.stroke();
  });

  const stopDrawing = () => {
    drawing = false;
    context.closePath();
  };

  canvas.addEventListener('pointerup', stopDrawing);
  canvas.addEventListener('pointercancel', stopDrawing);
  canvas.addEventListener('lostpointercapture', stopDrawing);

  document.querySelectorAll('.color-btn').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelector('.color-btn.active')?.classList.remove('active');
      button.classList.add('active');
      brushColor = button.dataset.color;
    });
  });

  document.querySelectorAll('.size-btn').forEach((button) => {
    button.addEventListener('click', () => {
      brushSize = Number(button.dataset.size);
    });
  });

  document.getElementById('canvas-clear')?.addEventListener('click', () => {
    fillPaper();
    hasDrawn = false;
    setError('');
  });

  document.getElementById('scrapbook-open')?.addEventListener('click', () => {
    setError('');
    dialog.showModal();
    requestAnimationFrame(resizeCanvas);
  });

  document.getElementById('scrapbook-close')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  window.addEventListener('resize', resizeCanvas);

  const relativeDate = (dateValue) => {
    const elapsed = Math.max(0, Date.now() - new Date(dateValue).getTime());
    if (elapsed < 60_000) return 'Just now';
    if (elapsed < 3_600_000) return `${Math.floor(elapsed / 60_000)}m ago`;
    if (elapsed < 86_400_000) return `${Math.floor(elapsed / 3_600_000)}h ago`;
    return new Date(dateValue).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  };

  const renderDoodle = (doodle) => {
    const card = document.createElement('article');
    card.className = 'scrapbook__card';
    card.dataset.doodleId = doodle.id;

    const imageWrap = document.createElement('div');
    imageWrap.className = 'scrapbook__image-wrap';

    const image = document.createElement('img');
    image.className = 'scrapbook__image';
    image.alt = `Doodle by ${doodle.artist}`;
    image.loading = 'lazy';
    image.src = client.storage.from(BUCKET).getPublicUrl(doodle.image_path).data.publicUrl;
    imageWrap.appendChild(image);

    const meta = document.createElement('div');
    meta.className = 'scrapbook__card-meta';

    const artist = document.createElement('p');
    artist.className = 'scrapbook__artist-name';
    artist.textContent = doodle.artist;

    const date = document.createElement('time');
    date.className = 'scrapbook__date';
    date.dateTime = doodle.created_at;
    date.textContent = relativeDate(doodle.created_at);

    meta.append(artist, date);
    card.append(imageWrap, meta);
    return card;
  };

  const addDoodle = (doodle) => {
    if (knownDoodleIds.has(doodle.id)) return;
    knownDoodleIds.add(doodle.id);
    grid.prepend(renderDoodle(doodle));
    while (grid.children.length > 24) grid.lastElementChild.remove();
    status.textContent = `${grid.children.length} recent doodle${grid.children.length === 1 ? '' : 's'}`;
    status.classList.remove('is-empty');
  };

  const loadDoodles = async () => {
    if (!client) {
      throw new Error('Supabase SDK failed to load.');
    }
    const { data, error: loadError } = await client
      .from(TABLE)
      .select('id, artist, image_path, created_at')
      .order('created_at', { ascending: false })
      .limit(24);
    if (loadError) throw loadError;

    grid.replaceChildren();
    knownDoodleIds.clear();
    data.forEach((doodle) => {
      knownDoodleIds.add(doodle.id);
      grid.appendChild(renderDoodle(doodle));
    });
    status.textContent = data.length ? `${data.length} recent doodle${data.length === 1 ? '' : 's'}` : 'No doodles yet. Leave the first one.';
    status.classList.toggle('is-empty', data.length === 0);
  };

  sendButton.addEventListener('click', async () => {
    const artist = artistInput.value.trim();
    if (artist.length < 2) {
      setError('Add a name or nickname at least 2 characters long.');
      artistInput.focus();
      return;
    }
    if (!hasDrawn) {
      setError('Draw something on the page before adding it.');
      return;
    }
    if (!client) {
      setError('The scrapbook connection is unavailable right now. Please try again later.');
      return;
    }

    setError('');
    sendButton.disabled = true;
    sendButton.textContent = 'Adding…';

    try {
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
      if (!blob) throw new Error('The drawing could not be exported.');
      if (blob.size > MAX_IMAGE_BYTES) {
        throw new Error('This drawing is too large. Clear some of the page and try again.');
      }

      const imagePath = `${crypto.randomUUID()}.png`;
      const { error: uploadError } = await client.storage
        .from(BUCKET)
        .upload(imagePath, blob, { contentType: 'image/png', upsert: false });
      if (uploadError) throw uploadError;

      const { data, error: insertError } = await client
        .from(TABLE)
        .insert({ artist: artist.slice(0, 32), image_path: imagePath })
        .select('id, artist, image_path, created_at')
        .single();
      if (insertError) throw insertError;

      addDoodle(data);
      dialog.close();
      artistInput.value = '';
      fillPaper();
      hasDrawn = false;
    } catch (submitError) {
      console.error('Could not add doodle to the scrapbook:', submitError);
      setError(submitError.message || 'The doodle could not be added. Please try again.');
    } finally {
      sendButton.disabled = false;
      sendButton.textContent = 'Add to scrapbook';
    }
  });

  if (client) {
    client
      .channel('scrapbook-doodles')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: TABLE }, ({ new: doodle }) => {
        if (initialLoadComplete) addDoodle(doodle);
        else pendingDoodles.push(doodle);
      })
      .subscribe((state) => {
        if (state === 'CHANNEL_ERROR' || state === 'TIMED_OUT') {
          console.error(`Scrapbook realtime connection state: ${state}`);
        }
      });
  }

  loadDoodles().catch((loadError) => {
    console.error('Could not load the scrapbook:', loadError);
    status.textContent = 'The scrapbook could not load. Please try again in a moment.';
  }).finally(() => {
    initialLoadComplete = true;
    pendingDoodles.forEach(addDoodle);
    pendingDoodles.length = 0;
  });

  dialog.addEventListener('close', () => {
    setError('');
  });
})();
