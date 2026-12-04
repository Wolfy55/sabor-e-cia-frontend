// TODO: colocar os arquivos em public/ambiente/ e trocar null pelo caminho, ex.: '/ambiente/salao.jpg'
const video = {
    visivel: false,
    src: null,       // ex.: '/ambiente/ambiente.mp4' (prefira vídeo curto e leve, até uns 20 MB)
    poster: null,    // ex.: '/ambiente/ambiente-capa.jpg'
    legenda: 'Vídeo do ambiente',
}

const fotos = [
    { id: 'salao', src: '/ambiente/salao.jpg', alt: 'Salão da Sabor e Cia com mesas e balcão da cafeteria.', legenda: 'Foto do salão' },
    { id: 'vitrine', src: null, alt: 'Vitrine com bolos e tortas', legenda: 'Foto da vitrine' },
    { id: 'mesas', src: null, alt: 'Mesas da cafeteria', legenda: 'Foto das mesas', visivel: false },
    { id: 'cafes', src: null, alt: 'Cafés servidos na mesa', legenda: 'Foto dos cafés', visivel: false },
]

export { video, fotos }
