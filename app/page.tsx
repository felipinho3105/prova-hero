import Image from "next/image";
import hero from "@/public/Hero.png";

export default function Home() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col place-items-center  justify-between gap-20 lg:flex-row">
      <div className="p-5 mx-auto flex gap-5 max-w-3xl min-w-2xl items-center justify-between flex-col">
        <div>
          <h1 className="text-[10rem] font-bold">No Pain</h1>
          <h1 className="text-[10rem] font-bold">No Gain</h1>
        </div>
        <h3 className="text-md text-gray-400">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate
          sapiente, autem accusamus similique quas soluta tenetur totam omnis
          blanditiis nisi tempore sequi.
        </h3>
        <div className="flex gap-5">
        <button className="px-6 py-4 mt-5 rounded-md bg-button-background text-white font-semibold hover:bg-button-background3 transition-colors">
          Saiba mais
        </button>
        <button className="px-10 py-4 mt-5 rounded-md bg-button-background2 text-white font-semibold hover:bg-button-background3 transition-colors">
          Planos
        </button>
        </div>
      </div>
      <Image
        src={hero}
        alt="Imagem do produto"
        className="relative z-10 w-full md:w-[80%] lg:w-[80%]"
      />
    </div>
  );
}
