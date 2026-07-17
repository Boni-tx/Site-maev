import { ServiceCategory, GalleryItem } from './types';

export const IMAGES = {
  hero: '/src/assets/images/maev_hero_1784245941028.jpg',
  nails: '/src/assets/images/maev_nails_1784245952803.jpg',
  spa: '/src/assets/images/maev_spa_1784245966875.jpg',
  interior: '/src/assets/images/maev_interior_1784245977930.jpg',
  logo: '/src/assets/logo.png', // O usuário pode subir o arquivo logo.png em /src/assets/logo.png
};

export const SERVICES_DATA: ServiceCategory[] = [
  {
    id: 'manicure-pedicure',
    title: 'Mãos & Pés',
    description: 'Cuidados clássicos e modernos para a saúde e beleza de suas mãos e pés.',
    items: [
      { id: '1', name: 'Manicure Premium', price: 'R$ 60', duration: '40 min', description: 'Cutilagem russa meticulosa, hidratação profunda e esmaltação de alta durabilidade.' },
      { id: '2', name: 'Pedicure Relaxante', price: 'R$ 75', duration: '50 min', description: 'Tratamento relaxante para os pés, esfoliação com óleos essenciais e cutilagem profissional.' },
      { id: '3', name: 'Combo Pé & Mão', price: 'R$ 120', duration: '90 min', description: 'O clássico completo Maév com nossa assinatura de requinte e agilidade.' },
      { id: '4', name: 'Cutilagem de Precisão', price: 'R$ 40', duration: '25 min', description: 'Foco exclusivo na remoção perfeita da cutícula sem agredir a pele.' },
    ]
  },
  {
    id: 'alongamentos-gel',
    title: 'Alongamento & Gel',
    description: 'Tecnologia avançada para unhas impecáveis, resistentes e com brilho vitrificado.',
    items: [
      { id: '5', name: 'Alongamento em Fibra de Vidro', price: 'R$ 220', duration: '120 min', description: 'Resultado ultrafino, natural e altamente resistente adaptado ao formato da sua unha.' },
      { id: '6', name: 'Esmaltação em Gel', price: 'R$ 90', duration: '45 min', description: 'Unhas perfeitamente secas instantaneamente com brilho espelhado por até 21 dias.' },
      { id: '7', name: 'Manutenção de Alongamento', price: 'R$ 140', duration: '90 min', description: 'Nivelamento de crescimento, reposição de gel e ajuste estrutural com acabamento luxuoso.' },
      { id: '8', name: 'Banho de Gel', price: 'R$ 130', duration: '60 min', description: 'Camada protetora de gel sobre a unha natural para evitar quebras e prolongar o esmalte.' },
    ]
  },
  {
    id: 'spa-pes',
    title: 'SPA & Renovação',
    description: 'Rituais sensoriais de relaxamento profundo para revitalizar pés e mente.',
    items: [
      { id: '9', name: 'SPA dos Pés Maév Signature', price: 'R$ 110', duration: '60 min', description: 'Imersão em sais aromáticos, esfoliação orgânica, máscara de argila nutritiva e massagem shiatsu.' },
      { id: '10', name: 'Blindagem de Unhas', price: 'R$ 80', duration: '40 min', description: 'Tratamento de fortalecimento intensivo com queratina e resinas especiais.' },
      { id: '11', name: 'Plástica Podal (Renovação)', price: 'R$ 130', duration: '50 min', description: 'Protocolo de alta eficácia para eliminação de calosidades e ressecamentos extremos.' },
    ]
  },
  {
    id: 'estetica-facial',
    title: 'Estética Facial',
    description: 'Protocolos de alto padrão para realçar sua beleza natural e jovialidade.',
    items: [
      { id: '12', name: 'Design de Sobrancelha com Visagismo', price: 'R$ 65', duration: '35 min', description: 'Estudo das proporções faciais para desenhar o arco ideal que empodera seu olhar.' },
      { id: '13', name: 'Micropigmentação Shadow / Fio a Fio', price: 'R$ 480', duration: '120 min', description: 'Técnica de preenchimento hiper-realista para sobrancelhas densas e naturais.' },
      { id: '14', name: 'Protocolo Hidra Lips', price: 'R$ 180', duration: '45 min', description: 'Super hidratação labial com microagulhamento de ácido hialurônico e vitaminas.' },
      { id: '15', name: 'Lash Lifting Maév', price: 'R$ 150', duration: '60 min', description: 'Curvatura e coloração dos cílios naturais para um olhar marcante e livre de rímel.' },
    ]
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'g1',
    src: IMAGES.nails,
    alt: 'Unhas em gel com folhas de ouro e acabamento impecável',
    category: 'unhas'
  },
  {
    id: 'g2',
    src: IMAGES.spa,
    alt: 'Protocolo de spa facial relaxante e nutrição labial',
    category: 'spa'
  },
  {
    id: 'g3',
    src: IMAGES.interior,
    alt: 'Nosso espaço de estética facial luxuoso e confortável',
    category: 'estetica'
  },
  {
    id: 'g4',
    src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800',
    alt: 'Nail art elegante e detalhada',
    category: 'unhas'
  },
  {
    id: 'g5',
    src: 'https://images.unsplash.com/photo-1519415590266-606093d37e5e?auto=format&fit=crop&q=80&w=800',
    alt: 'Esmaltação de alta durabilidade e brilho premium',
    category: 'unhas'
  },
  {
    id: 'g6',
    src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800',
    alt: 'Atendimento de alto padrão facial',
    category: 'estetica'
  }
];
