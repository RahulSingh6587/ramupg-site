// Loads only one demo video: the vertical one on phones, the landscape one on laptops.
document.querySelectorAll('video.demo-video').forEach(function (v) {
  var tall = window.matchMedia('(max-width: 640px)').matches;
  var name = tall ? 'demo-9x16' : 'demo-16x9';
  if (tall) v.classList.add('tall');
  v.poster = '/media/' + name + '.jpg';
  v.src = '/media/' + name + '.mp4';
  v.muted = true;
  var p = v.play();
  if (p && p.catch) p.catch(function () {});
});
