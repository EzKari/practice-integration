import React from 'react'
// import { useGetProductQuery } from '../../services/productApi';

const Home = () => {
// const {data:product} = useGetProductQuery();

const product =[
  {
    name:'Banana',
    price:'300',
    description:'Best in the world',
    image:'https://www.dole.com/sites/default/files/media/2025-01/banana-cavendish_0.png'
  },
  
  {
    name:'Mango',
    price:'600',
    description:'Best in the world',
    image:'https://www.dole.com/sites/default/files/media/2025-01/banana-cavendish_0.png'
  },
  
  {
    name:'Anana',
    price:'700',
    description:'Best in the world',
    image:'https://www.dole.com/sites/default/files/media/2025-01/banana-cavendish_0.png'
  },
  
  {
    name:'Grape',
    price:'200',
    description:'Best in the world',
    image:'https://www.dole.com/sites/default/files/media/2025-01/banana-cavendish_0.png'
  },
  
]

console.log("product all data" ,product)


  return (
   <section class="bg-white py-12 text-gray-700 sm:py-16 lg:py-20">
  <div class="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-md text-center">
      <h2 class="font-serif text-2xl font-bold sm:text-3xl">White Market</h2>
    </div>

    <div class="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4 lg:mt-16">
      


    {product.map((products)=>(

      <article class="relative flex flex-col overflow-hidden rounded-lg border">
        <div class="aspect-square overflow-hidden">
          <img class="h-full w-full object-cover transition-all duration-300 group-hover:scale-125" src={products.image} alt="" />
        </div>
        <div class="absolute top-0 m-2 rounded-full bg-white">
          <p class="rounded-full bg-emerald-500 p-1 text-[8px] font-bold uppercase tracking-wide text-white sm:py-1 sm:px-3">Sale</p>
        </div>
        <div class="my-4 mx-auto flex w-10/12 flex-col items-start justify-between">
          <div class="mb-2">
            <p class="mr-3 text-sm font-semibold">${products.price}</p>
            <p class="text-xs text-gray-400">{products.description} </p> 
          </div>
          <h3 class="mb-2 text-sm text-gray-400">{products.name}</h3>
        </div>
        <button class="group mx-auto mb-2 flex h-10 w-10/12 items-stretch overflow-hidden rounded-md text-gray-600">
          <div class="flex w-full items-center justify-center bg-gray-100 text-xs uppercase transition group-hover:bg-emerald-600 group-hover:text-white">Add</div>
          <div class="flex items-center justify-center bg-gray-200 px-5 transition group-hover:bg-emerald-500 group-hover:text-white">+</div>
        </button> 
      </article>
      ))}
    
    </div>
  </div>
</section>

  )
}

export default Home
