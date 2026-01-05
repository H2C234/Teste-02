
import { ServiceTable } from './types';

export const SERVICOS_DATABASE: ServiceTable = {
  "Consultoria Técnica": {
    "Visita Técnica": 350,
    "Parecer Técnico": 480,
    "Hora Técnica": 280
  },
  "Fiscalização de Obras": {
    "Residencial até 500m²": 12.5,
    "Comercial até 1000m²": 15.8,
    "Industrial acima de 1000m²": 18.2
  },
  "Laudos de Vistoria": {
    "Até 100m²": 650,
    "101 a 500m²": 950,
    "Acima de 500m²": 1350
  },
  "Projeto de Instalações": {
    "Residencial até 500m²": 10.2,
    "Hospitalar até 1000m²": 14.5,
    "Escolar acima de 1000m²": 16.8
  },
  "Projeto de Subestação": {
    "Até 300 kVA": 5800,
    "301 a 1000 kVA": 9200,
    "Acima de 1000 kVA": 14500
  },
  "Sistema Fotovoltaico": {
    "Até 5 kWp": 3200,
    "6 a 15 kWp": 4800,
    "Acima de 15 kWp": 7200
  },
  "Infraestrutura Urbana": {
    "Projeto de Loteamento (por lote)": 180,
    "Rede de Água (por km)": 2200,
    "Rede de Esgoto (por km)": 2500
  },
  "Perícias e Avaliações": {
    "Perícia Técnica Simples": 1200,
    "Perícia Judicial Complexa": 2800,
    "Avaliação de Imóvel até 500m²": 950,
    "Avaliação de Equipamento": 1350
  },
  "Projetos em BIM": {
    "Projeto Arquitetônico BIM até 500m²": 18.5,
    "Projeto Estrutural BIM até 1000m²": 22.0,
    "Instalações Prediais BIM acima de 1000m²": 25.0
  },
  "Telecomunicações": {
    "Projeto de Rede Óptica (por km)": 3100,
    "Projeto de Estação Rádio Base": 6800,
    "Infraestrutura de Cabeamento Estruturado": 4200
  },
  "Matriz Energética": {
    "Estudo de Viabilidade Energética": 7500,
    "Plano de Eficiência Energética": 9800,
    "Diagnóstico de Consumo": 6200
  },
  "Estudos Técnicos": {
    "Estudo de Impacto Ambiental": 14500,
    "Plano Diretor Urbano": 18500,
    "Estudo de Viabilidade Técnica e Econômica": 11200
  }
};
