import { nanoid } from 'nanoid'
import React, { useContext } from 'react'
import { useForm } from 'react-hook-form'
import { recipeContext } from '../context/RecipeContext'

const Create = () => {
  const { register, handleSubmit,reset} = useForm()

  const { data, setdata } = useContext(recipeContext);

  const SubmitHandler = (recipe)=>{
    recipe.id = nanoid()
    setdata([...data, recipe])
    reset()
  }

  return (
    <form onSubmit={handleSubmit(SubmitHandler)} >
      <input className='block border-b outline-0 p-2' {...register("image")} placeholder='Enter image URL' type="url" />
      <small className="text-red-500">This is how the error is shown </small>
      <input className='block border-b outline-0 p-2' {...register("title")} placeholder='Recipe Title' type="text" />
      <input className='block border-b outline-0 p-2' {...register("chef")} placeholder='Chef Name' type="text" />
      <textarea className='block border-b outline-0 p-2' {...register("description")} placeholder='Recipe Description'  />
      <textarea className='block border-b outline-0 p-2' {...register("ingredients")} placeholder='Recipe Ingredients'  />
      <textarea className='block border-b outline-0 p-2' {...register("instructions")} placeholder='Recipe Instructions'  />
      <select className='block border-b outline-0 p-2' {...register("category")} placeholder='Recipe Category'>
        <option className='bg-gray-500' value="cat-1">Category 1</option>
        <option className='bg-gray-500' value="cat-2">Category 2</option>
        <option className='bg-gray-500' value="cat-3">Category 3</option>
      </select>
      <button className='block mt-5 px-4 py-2 rounded-lg bg-blue-500'>Save Recipe</button>
    </form>
  )
}

export default Create