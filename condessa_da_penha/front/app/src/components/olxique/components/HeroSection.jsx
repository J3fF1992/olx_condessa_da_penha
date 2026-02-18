import React from 'react';
import Slider from 'react-slick';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Importe os estilos do slick-carousel
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

// Componentes de navegação personalizados
const PrevArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{ ...style, display: "block", left: "20px", zIndex: 1 }}
      onClick={onClick}
    >
      <ChevronLeft className="w-8 h-8 text-gray-600" />
    </div>
  );
};

const NextArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{ ...style, display: "block", right: "20px", zIndex: 1 }}
      onClick={onClick}
    >
      <ChevronRight className="w-8 h-8 text-gray-600" />
    </div>
  );
};

export default function HeroSection({ featuredItems }) {
  // Configurações do carrossel
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    customPaging: i => (
      <div className="w-3 h-3 rounded-full bg-gray-300 mx-1 transition-all"></div>
    ),
    dotsClass: "slick-dots custom-dots"
  };

  return (
    <section className="relative p-8 my-8 bg-white rounded-lg shadow-sm overflow-hidden">
      <Slider {...settings}>
        {featuredItems.map((item, index) => (
          <div key={index} className="px-4">
            <div className="flex flex-col md:flex-row items-center justify-center space-y-6 md:space-y-0 md:space-x-12">
              {/* Lado esquerdo com a imagem de destaque */}
              <div className="flex-shrink-0">
                <div className="w-48 h-48 bg-gray-200 rounded-md">
                  {/* Renderize a imagem do item */}
                </div>
              </div>
              
              {/* Lado direito com o depoimento */}
              <div className="text-center md:text-left">
                <div className="relative text-lg font-bold text-gray-700">
                  <span className="text-4xl text-purple-600">“</span>
                  {item?.quote || "As vendas aumentaram bastante e as visualizações dos anúncios também. As pessoas se sentiram mais seguras pra comprar."}
                  <span className="text-4xl text-purple-600">”</span>
                </div>
                <div className="mt-4">
                  <p className="font-semibold text-gray-800">- {item?.seller?.name || "Igor Nova"}</p>
                  <p className="text-sm text-gray-500">Desapegado do mês</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
}