export enum Course {
  DATA_SCIENCE = 'Ciência de Dados',
  INFO_MANAGEMENT = 'Gestão de Informação',
  INFO_SYSTEMS = 'Sistemas e Tecnologias de Informação'
}

export interface Option {
  id: string;
  text: string;
  course: Course;
}

export interface Question {
  id: number;
  text: string;
  options: Option[];
}

export interface Result {
  course: Course;
  title: string;
  description: string;
  image: string;
  url: string;
}
