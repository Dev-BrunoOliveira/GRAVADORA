import type { VideoProject } from '../types';

export const PORTFOLIO_PROJECTS: VideoProject[] = [
  {
    id: 'video-look-1',
    title: 'King Leblon',
    client: 'GoudContent',
    aspectRatio: '9/16', // Formato vertical mobile (9:16)
    thumbnailUrl: '/LeblonJames.jfif',
    videoUrl: '/look.MOV',
    description: 'Produção audiovisual mobile em formato vertical (9:16), pronta para exibição.',
    featured: true,
  },
  {
    id: 'video-look-2',
    title: 'Stephen Curry',
    client: 'GoudContent',
    aspectRatio: '9/16', // Formato vertical mobile (9:16)
    thumbnailUrl: '/Curry.jpg',
    videoUrl: '/look.MOV',
    description: 'Produção audiovisual mobile em formato vertical (9:16), pronta para exibição.',
  },
   {
    id: 'video-look-3',
    title: 'Michael Jordan',
    client: 'GoudContent',
    aspectRatio: '9/16', // Formato vertical mobile (9:16)
    thumbnailUrl: '/Jordan.jpg',
    videoUrl: '/look.MOV',
    description: 'Produção audiovisual mobile em formato vertical (9:16), pronta para exibição.',
  },
  {
    id: 'video-look-4',
    title: 'Gui Santos',
    client: 'GoudContent',
    aspectRatio: '9/16', // Formato vertical mobile (9:16)
    thumbnailUrl: '/Santos.jpg',
    videoUrl: '/look.MOV',
    description: 'Produção audiovisual mobile em formato vertical (9:16), pronta para exibição.',
  },
  {
    id: 'video-showreel-run-1',
    title: 'Corrida Anual das Mulheres',
    client: 'GoudContent Produtora',
    aspectRatio: '16/9', // Formato horizontal (16:9)
    thumbnailUrl: 'https://s1.static.brasilescola.uol.com.br/be/2023/01/mulher-asiatica-correndo-com-roupa-e-tenis-na-cor-laranja.jpg',
    videoUrl: '/run.mp4',
    description: 'Fizemosa cobertura de um evento esportivo, capturando a energia e a emoção da corrida anual das mulheres.',
  },
  {
    id: 'video-showreel-run-2',
    title: 'Nubank',
    client: 'GoudContent Produtora',
    aspectRatio: '16/9', // Formato horizontal (16:9)
    thumbnailUrl: 'https://nu.com/media/2023/05/fachada_nubank-1024x576.jpg',
    videoUrl: '/run.mp4',
    description: 'Desenvolvemos um filme institucional para o Nubank, destacando a inovação e a experiência do cliente.',
  },
  {
    id: 'video-showreel-run-3',
    title: 'Decathlon',
    client: 'GoudContent Produtora',
    aspectRatio: '16/9', // Formato horizontal (16:9)
    thumbnailUrl: 'https://i2-prod.rsvplive.ie/article36895461.ece/ALTERNATES/s1200f/0_GettyImages-2250818497.jpg',
    videoUrl: '/run.mp4',
    description: 'Registramos como é a experiência de compra na Decathlon, mostrando a variedade de produtos e a satisfação dos clientes.',
  },
  {
    id: 'video-showreel-run-4',
    title: 'Banco Inter',
    client: 'GoudContent Produtora',
    aspectRatio: '16/9', // Formato horizontal (16:9)
    thumbnailUrl: 'https://forbes.com.br/wp-content/uploads/2021/03/tech-bancointer-300321-divulgacao.jpg',
    videoUrl: '/run.mp4',
    description: 'Elaboramos um vídeo institucional para o Banco Inter, destacando seus serviços financeiros e a experiência do usuário.',
  }
];
