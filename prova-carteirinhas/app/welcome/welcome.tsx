import logoDark from "./logo-dark.svg";
import logoLight from "./logo-light.svg";

const Carteiras = [
  {
   id: 1,
   nome: "Gabriel Marti",
   idade: "21",
   Data: "12/08/2026",
   cursos: "Análise e Desenvolvimentos de Sistema",

  },

  {
    id:2,
    nome: "Amanda Rodrigues",
    idade: "19",
    Data: "13/08/2026",
    cursos: "Desing Gráfico",

  },

  {
    id:3,
    nome: "Carlos eduardo",
    idade: "23",
    Data: "14/08/2026",
    cursos: "Engenharia de Software",
  },

  {
    id:4,
    nome: "Beatriz Almeida",
    idade: "20",
    Data: "15/08/2026",
    cursos: "Administração",
  },

  {
    id:5,
    nome: "Rafael Souza",
    idade: "22",
    Data: "16/08/2026",
    cursos: "Sistema da Informação",
  },

 

];
export function Welcome() {
  return (
    <main className="flex flex-col items-center  min-h-screen bg-gray-100 ">
      <div className="flex flex-col justify-center items-center ">
        <h1 className="font-bold">Carteirinhas da Biblioteca</h1>
        <p className="text-gray-300"> alunos autorizados para empréstimo de livros</p>
      </div>
      <div className=" grid grid-cols-3 gap-4 mt-5 ">
        {Carteiras.map((Carteiras) =>  (
          <div key={Carteiras.id}  className= ' mx-auto flex flex-col   gap-3 w-full h-full rounded-xl bg-white p-6 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10'>
           
            <div className="border-b-2    ">
              <h1 className="text-sm">BIBLIOTECA ACADÊMICA</h1>
              <h1 className="font-bold text-xl">Carteirinha do Aluno</h1>
            </div>
            
           
            <div>
               <p className="text-gray-300 text-sm"> Nome</p>
               <p>{Carteiras.nome}</p>
            </div>
            <div>
              <p className="text-gray-300 text-sm"> Curso</p>
              <p>{Carteiras.cursos}</p>
            </div>
            <div>
              <p className="text-gray-300 text-sm"> Idade</p>
            <p>{Carteiras.idade}</p>
            </div>
            <div className="bg-gray-200 rounded-lg p-3">
              <p className="text-gray-400 text-sm"> Data de Emissão</p>
              <p>{Carteiras.Data}</p>
            </div>
          </div>
          
      ))}
      </div>
    </main>
  );
}


