// Série 1 do formato vertical: "Do chinelo ao carro". Personagens originais do canal E SE ACONTECER?.
// Usa o motor de bonecos do Vídeo 6 (../video06/bonecos.js) e acrescenta personagens e um estilo de cabelo.

// Caio: 17 anos, Zona Norte de SP. Só tem um chinelo velho e uma ideia: trocar, trocar e trocar até chegar num carro.
ELENCO.caio = { pele: '#b47a52', cabelo: '#1c1310', estiloCabelo: 'crespo_curto', moletom: '#18b2a8', calca: '#3d5a8a', tenis: '#f4c430', bochecha: '#c9765c', camiseta: true, estampa: '$' };
// Vó Cida: avó do Caio, 72 anos. Não acredita em nada, mas é a melhor negociadora do bairro.
ELENCO.cida = { pele: '#e8c2a0', cabelo: '#d9d4cf', estiloCabelo: 'coque', oculos: 'redondo', moletom: '#e0668e', saia: '#4f7a5a', tenis: '#7a4a32', bochecha: '#e29a86' };
// Dudu: vizinho e parceiro de trocas do Caio. Fala rápido e sempre conhece "um cara".
ELENCO.dudu = { pele: '#f0cfb0', cabelo: '#c98a3c', estiloCabelo: 'topete', moletom: '#7b5cd6', calca: '#2c2c34', tenis: '#ffffff', bochecha: '#f0a08c' };

const _cabeloOriginal = _cabelo;
// eslint-disable-next-line no-global-assign
_cabelo = function (c, P, R, fundo) {
  if (P.estiloCabelo !== 'crespo_curto') return _cabeloOriginal(c, P, R, fundo);
  if (fundo) return;
  c.fillStyle = P.cabelo; c.strokeStyle = CONTORNO; c.lineWidth = 5;
  // cabelo crespo baixinho, topo reto, com risquinho na lateral
  c.beginPath(); c.arc(0, 0, R * 1.02, Math.PI * 1.1, Math.PI * 1.9);
  c.lineTo(R * 0.84, -R * 0.5); c.quadraticCurveTo(0, -R * 0.74, -R * 0.84, -R * 0.5);
  c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 5; c.lineCap = 'round';
  c.beginPath(); c.moveTo(R * 0.4, -R * 0.86); c.lineTo(R * 0.7, -R * 0.66); c.stroke();
};

// Chinelo na mão (o primeiro item da série)
function chinelo(c, x, y, s = 1) {
  c.save(); c.translate(x, y - 18); c.rotate(-0.5); c.scale(s, s);
  c.fillStyle = '#3a7bd5'; c.strokeStyle = CONTORNO; c.lineWidth = 4;
  c.beginPath(); c.ellipse(0, 0, 22, 52, 0, 0, 7); c.fill(); c.stroke();
  c.strokeStyle = '#f4f4f4'; c.lineWidth = 6; c.beginPath(); c.moveTo(-16, 4); c.lineTo(0, -26); c.lineTo(16, 4); c.stroke();
  c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-8, 30); c.lineTo(6, 40); c.stroke();
  c.restore();
}
