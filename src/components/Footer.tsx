import { MapPin, Phone, Instagram, Clock, Sparkles, ExternalLink, Mail } from 'lucide-react';

export default function Footer() {
  const locations = [
    {
      city: 'Erechim - RS',
      neighborhood: 'Três Vendas',
      address: 'Av. José Oscar Salazar, 538',
      phone: '(54) 9 9943-9326',
      mapsUrl: 'https://maps.google.com/?q=Av.+Jos%C3%A9+Oscar+Salazar,+538+-+Tr%C3%AAs+Vendas,+Erechim+-+RS',
    },
    {
      city: 'Passo Fundo - RS',
      neighborhood: 'Centro',
      address: 'Av. Brasil Oeste, 1200',
      phone: '(54) 9 9943-9326',
      mapsUrl: 'https://maps.google.com/?q=Av.+Brasil+Oeste,+1200+-+Centro,+Passo+Fundo+-+RS',
    }
  ];

  const schedule = [
    { days: 'Segunda a Sexta', hours: '08:00 às 19:30' },
    { days: 'Sábados', hours: '08:00 às 17:00' },
    { days: 'Domingos & Feriados', hours: 'Fechado' },
  ];

  return (
    <footer id="contato" className="bg-[#120E0D] text-white pt-24 pb-12 relative overflow-hidden">
      {/* Decorative background circle */}
      <div className="absolute bottom-[-100px] left-[-100px] w-96 h-96 bg-maev-rosa-choque/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-12 right-[-50px] w-80 h-80 bg-maev-dourado/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Upper call to action section */}
        <div className="bg-gradient-to-r from-maev-rosa-seco/25 via-maev-rosa-choque/10 to-transparent p-8 md:p-12 rounded-[32px] border border-white/10 mb-20 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center lg:text-left max-w-xl">
            <div className="inline-flex items-center space-x-2 bg-maev-dourado/20 text-maev-dourado px-3 py-1 rounded-full text-[10px] font-arboria uppercase tracking-wider font-semibold">
              <Sparkles size={12} className="animate-spin" />
              <span>Viva a Experiência</span>
            </div>
            <h3 className="font-playfair text-2xl md:text-4xl font-bold tracking-tight">
              Pronta para despertar sua melhor versão?
            </h3>
            <p className="font-nunito text-sm md:text-base text-gray-300 leading-relaxed">
              Agende seu horário online em poucos cliques e garanta um momento inteiramente dedicado ao seu cuidado, relaxamento e autoestima.
            </p>
          </div>

          <div className="shrink-0 w-full lg:w-auto">
            <a
              href="https://wa.me/5554999439326"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full lg:w-auto inline-flex items-center justify-center bg-maev-rosa-choque hover:bg-white text-white hover:text-maev-rosa-choque px-8 py-4.5 rounded-full font-arboria text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 active:scale-95"
            >
              <Phone size={14} className="mr-2.5" />
              Agendar pelo WhatsApp
            </a>
          </div>
        </div>

        {/* Main Footer Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-white/10">
          
          {/* Column 1: Brand presentation */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center space-x-2">
              <span className="font-playfair text-3xl font-bold tracking-widest text-white">
                MAÉV
              </span>
              <div className="w-1.5 h-1.5 rounded-full bg-maev-dourado"></div>
            </div>
            
            <p className="font-nunito text-sm text-gray-300 leading-relaxed max-w-sm">
              Um conceito de alto padrão que une esmalteria de luxo e estética facial de precisão. Criado para acolher, empoderar e edificar vidas.
            </p>

            {/* Social channels */}
            <div className="flex items-center space-x-4 pt-2">
              <a
                href="https://instagram.com/maevtresvendaserechim"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-maev-rosa-choque hover:bg-maev-rosa-choque/20 text-gray-300 hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="Instagram Maév"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://wa.me/5554999439326"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-maev-rosa-choque hover:bg-maev-rosa-choque/20 text-gray-300 hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="WhatsApp Maév"
              >
                <Phone size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Units and locations */}
          <div className="lg:col-span-5 space-y-6">
            <h4 className="font-arboria text-xs uppercase tracking-[0.2em] text-maev-dourado font-bold">
              Nossas Unidades
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {locations.map((loc, i) => (
                <div key={i} className="space-y-2 group">
                  <div className="flex items-center space-x-2 text-white">
                    <MapPin size={16} className="text-maev-rosa-choque shrink-0" />
                    <span className="font-arboria text-sm font-bold tracking-wide">{loc.city}</span>
                  </div>
                  <p className="font-nunito text-xs text-gray-400">
                    Bairro {loc.neighborhood} <br />
                    {loc.address}
                  </p>
                  <p className="font-nunito text-xs text-gray-300 font-semibold">{loc.phone}</p>
                  <a
                    href={loc.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-[11px] font-arboria text-maev-dourado hover:text-white underline transition-colors pt-1 gap-1"
                  >
                    Rotas Google Maps
                    <ExternalLink size={10} />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Column 3: Working hours */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="font-arboria text-xs uppercase tracking-[0.2em] text-maev-dourado font-bold">
              Horários de Atendimento
            </h4>

            <div className="space-y-4">
              {schedule.map((item, i) => (
                <div key={i} className="flex justify-between items-center text-xs">
                  <span className="font-nunito text-gray-400">{item.days}</span>
                  <span className="font-arboria text-white font-semibold tracking-wide bg-white/5 px-2.5 py-1 rounded-md">
                    {item.hours}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex items-center space-x-2 text-xs text-gray-400 font-nunito border-t border-white/5 pt-4">
              <Clock size={14} className="text-maev-rosa-choque" />
              <span>Recomendamos agendamento prévio</span>
            </div>
          </div>

        </div>

        {/* Lower footer copyright details */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 text-xs text-gray-500 font-nunito">
          <div>
            © {new Date().getFullYear()} Maév Esmalteria & Estética Facial. Todos os direitos reservados.
          </div>
          <div className="flex items-center space-x-6">
            <a href="#sobre" className="hover:text-white transition-colors">Quem Somos</a>
            <a href="#servicos" className="hover:text-white transition-colors">Serviços</a>
            <a href="mailto:contato@maev.com.br" className="hover:text-white transition-colors flex items-center gap-1">
              <Mail size={12} />
              Fale Conosco
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
