// Interfaces dos dados recebidos da API DEISI Shop (https://deisishop.pw.deisi.ulusofona.pt/docs)

export interface Rating {
  rate: number;
  count: number;
}

export interface Product {
  id: number;
  title: string;
  // A API devolve o preço como texto, por exemplo "22.50".
  price: string;
  description: string;
  // Nome da categoria (por exemplo "T-shirts"), não o seu id.
  category: string;
  // Caminho relativo, por exemplo "/media/produto_imagens/tshirt-1-1.png".
  image: string;
  rating: Rating;
}

export interface Category {
  id: number;
  name: string;
}

// Pedido e resposta de POST /buy
export interface BuyRequest {
  products: number[];
  student: boolean;
  coupon: string;
  name: string;
}

export interface BuyResponse {
  totalCost: string;
  reference: string;
  message: string;
  error?: string;
}

// Dados locais (app/data/tecnologias.json) e da página Input
export interface Tecnologia {
  id: number;
  title: string;
  image: string;
  description: string;
  rating: number;
}

export interface Tarefa {
  id: string;
  texto: string;
}
