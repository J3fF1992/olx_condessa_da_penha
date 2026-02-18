import React from 'react';
import { 
  User, 
  ChevronRight, 
  Home, 
  Car, 
  Wrench, 
  Smartphone, 
  Lamp, 
  Bike, 
  Briefcase, 
  Shirt, 
  Baby, 
  PawPrint, 
  Guitar, 
  Tractor, 
  Store, 
  Camera, 
  Gamepad, 
  Monitor, 
  Headphones, 
  Laptop, 
  Microwave, 
  Sofa, 
  Hammer, 
  Laptop as Desktop, // Reutilizando um ícone
} from 'lucide-react';

export default function SideMenu({ isOpen, onClose }) {
  if (!isOpen) return null;

  const categories = [
    { name: 'Imóveis', icon: <Home size={20} /> },
    { name: 'Autos', icon: <Car size={20} /> },
    { name: 'Autopeças', icon: <Wrench size={20} /> },
    { name: 'Celulares e Telefonia', icon: <Smartphone size={20} /> },
    { name: 'Casa, Decoração e Utensílios', icon: <Lamp size={20} /> },
    { name: 'Esportes e Fitness', icon: <Bike size={20} /> },
    { name: 'Serviços', icon: <Briefcase size={20} /> },
    { name: 'Moda e beleza', icon: <Shirt size={20} /> },
    { name: 'Artigos infantis', icon: <Baby size={20} /> },
    { name: 'Animais de estimação', icon: <PawPrint size={20} /> },
    { name: 'Música e hobbies', icon: <Guitar size={20} /> },
    { name: 'Agro e indústria', icon: <Tractor size={20} /> },
    { name: 'Vagas de emprego', icon: <Briefcase size={20} /> },
    { name: 'Comércio', icon: <Store size={20} /> },
    { name: 'Câmeras e Drones', icon: <Camera size={20} /> },
    { name: 'Games', icon: <Gamepad size={20} /> },
    { name: 'TVs e vídeo', icon: <Monitor size={20} /> },
    { name: 'Áudio', icon: <Headphones size={20} /> },
    { name: 'Informática', icon: <Laptop size={20} /> },
    { name: 'Eletro', icon: <Microwave size={20} /> },
    { name: 'Móveis', icon: <Sofa size={20} /> },
    { name: 'Materiais de Construção', icon: <Hammer size={20} /> },
    { name: 'Escritório e Home Office', icon: <Desktop size={20} /> },
  ];

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Menu Lateral */}
      <div className="fixed top-0 left-0 h-full w-80 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out">
        {/* Cabeçalho do Menu */}
        <div className="bg-orange-500 text-white p-4 flex items-center gap-2">
          <User size={24} />
          <h2 className="text-xl font-semibold">Olá, faça seusss login</h2>
        </div>

        {/* Cabeçalho do Menu 
        <div className="bg-orange-500 text-white p-4 flex items-center gap-3">
        <img
            src="/olxique/olxique-icon.png"
            alt="OLXique"
            className="h-6 w-6"
        />
        <User size={20} />
        <h2 className="text-lg font-semibold">Olá, façaaaaa seu login</h2>
        </div>*/}


        {/* Seção de Categorias */}
        <div className="p-4 overflow-y-auto h-[calc(100vh-64px)]">
          <ul>
            {categories.map((item, index) => (
              <li 
                key={index} 
                className="py-2 flex items-center justify-between gap-4 px-2 rounded-md transition-colors"
              >
                <div className="flex items-center gap-4">
                  <span className="text-gray-500">{item.icon}</span>
                  <a href="#" className="text-gray-700 hover:text-orange-500">
                    {item.name}
                  </a>
                </div>
                <ChevronRight size={20} className="ml-auto text-gray-400" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}