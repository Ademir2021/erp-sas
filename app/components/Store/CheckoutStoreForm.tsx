import { useRouter } from "next/navigation";
import { TItem, TResponseImages } from "@/app/models/TItem";
import { Dispatch, useState } from "react";
import { MsgMethodPay } from "../Sale/helpers/MsgMethodPay";

type Props = {
  item: TItem;
  responseImages: TResponseImages[];
  buyNow: Function
  addToCart: Function
  amount: number
  setAmount: Dispatch<number>
  sucess: string
};

export default function CheckoutStorePage({
  item,
  responseImages,
  buyNow,
  addToCart,
  amount,
  setAmount,
  sucess }: Props) {

  const router = useRouter();

  const itemImages = responseImages.filter((img) => img.idItem === item.id);
  const [imageSelected, setImageSelected] = useState("");

  return (
    <>
      <div className="w-full max-w-6xl mx-auto px-4 py-4">
        <nav
          aria-label="Navegação"
          className="flex items-center gap-2 text-sm text-gray-600"
        >
          <button
            type="button"
            onClick={() => router.back()}
            className=" text-blue-500 hover:text-blue-800 transition cursor-pointer"
          >
            Voltar
          </button>
          <span className="text-gray-400">›</span>
          <span className="text-blue-400">{item.subGroup.group.name}</span>
          <span className="text-gray-400">›</span>
          <span className="text-blue-400">{item.subGroup.name}</span>
        </nav>
      </div>
      <main className="min-h-screen bg-gray-300 text-gray-900 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Título */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-800">
              Finalizar Compra
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Produto — Código de barras: <span className="font-medium text-gray-700">{item.barCode}</span>
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* PRODUTO */}
            <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-6">
              {/*  IMAGES ITEMS */}
              <div className="flex flex-col md:flex-row gap-8">
                {/* IMAGEM */}
                <div className="w-full md:w-1/2 flex flex-col lg:flex-row items-center justify-center gap-4">
                  {/* Imagem principal */}
                  <div className="w-full flex-1 flex items-center justify-center order-1">
                    {itemImages.length > 0 ? (
                      <img
                        src={`${process.env.NEXT_PUBLIC_API_IMG}/${item.id}/${imageSelected || itemImages[0].fileName}`}
                        alt={item.imagem || item.name}
                        className="max-w-67 p-1 object-contain rounded-lgp-2"
                      />
                    ) : (
                      <p className="text-gray-500">Sem imagem</p>
                    )}
                  </div>

                  {/* Miniaturas */}
                  <div className=" max-w-90 lg:w-auto grid grid-cols-4 sm:grid-cols-5 lg:grid-cols-1 gap-1 justify-items-center order-2 lg:order-1 max-h-500 overflow-y-auto p-1">
                    {itemImages.length > 0 ? (
                      itemImages.map((img) => (
                        <button
                          key={img.id}
                          type="button"
                          onMouseEnter={() => setImageSelected(img.fileName)}
                          onClick={() => setImageSelected(img.fileName)}
                          className="cursor-pointer w-16 h-16 sm:w-18 sm:h-18 p-1 rounded-md border border-gray-300 hover:border-blue-500 transition flex items-center justify-center bg-white"
                        >
                          <img
                            src={`${process.env.NEXT_PUBLIC_API_IMG}/${img.idItem}/${img.fileName}`}
                            alt={item.name}
                            className="w-full h-full object-contain"
                          />
                        </button>
                      ))
                    ) : (
                      <span className="text-gray-500 text-sm">Sem imagens</span>
                    )}
                  </div>
                </div>
                {/* INFORMAÇÕES */}
                <div className="flex-1">
                  <h2 className="text-xl font-medium mb-4">{item.name}</h2>
                  <div className="border-b pb-5">
                    <span className="text-sm text-gray-500">Preço</span>
                    <div className="text-3xl font-semibold mt-1">
                      R$ {item.priceMax.toFixed(2)}
                    </div>
                    <p className="text-sm text-green-600 mt-2">
                      Em até 12x sem juros
                    </p>
                  </div>
                  {/* QUANTIDADE */}
                  <div className="mt-5">
                    <label className="text-sm font-medium">Quantidade</label>
                    <div className="flex items-center mt-2">
                      <button
                        className="w-10 h-10 border rounded-l-md hover:bg-gray-100 cursor-pointer"
                        onClick={() => setAmount(Math.max(1, amount - 1))}
                      >
                        -
                      </button>
                      <div className="w-12 h-10 border-t border-b flex items-center justify-center">
                        {amount}
                      </div>
                      <button
                        className="w-10 h-10 border rounded-r-md hover:bg-gray-100 cursor-pointer"
                        onClick={() => setAmount(amount + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  {/* ENTREGA */}
                  <div className="mt-6">
                    <p className="font-medium">🚚 Entrega</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Consulte o prazo e o valor do frete
                    </p>
                    <button className="text-blue-600 text-sm mt-2">
                      Informar CEP
                    </button>
                  </div>
                </div>
              </div>
            </div>
            {/* RESUMO DA COMPRA */}
            <div className="bg-white rounded-lg shadow-sm p-6 h-fit">
              <h2 className="text-lg font-semibold mb-5">Resumo da compra</h2>
              <div className="flex justify-between text-sm mb-3">
                <span>Produto</span>
                <span>R$ {item.priceMax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm mb-4">
                <span>Frete</span>
                <span className="text-green-600">Grátis</span>
              </div>
              <div className="border-t pt-4 flex justify-between">
                <span className="font-semibold">Total</span>
                <span className="text-2xl font-semibold">
                  R$ {(item.priceMax * amount).toFixed(2)}
                </span>
              </div>
              {/* BOTÃO COMPRAR */}
              <button
                className="cursor-pointer w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-md transition"
                onClick={() => buyNow()}
              >
                {" "}
                Comprar agora{" "}
              </button>
              {/* CARRINHO */}
              <button
                className="cursor-pointer w-full mt-3 bg-blue-100 hover:bg-blue-200 text-blue-700 font-semibold py-3 rounded-md transition"
                onClick={() => addToCart()}
              >
                Adicionar ao carrinho
              </button>
              {sucess && <MsgMethodPay msg={amount + " " + sucess} />}
              {/* SEGURANÇA */}
              <div className="mt-6 text-sm text-gray-500">
                <p className="mb-2">🔒 Compra segura</p>
                <p>Seus dados estão protegidos.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
