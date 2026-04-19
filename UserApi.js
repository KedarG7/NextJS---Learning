export const ProductUser = async  ()=>{
  const response = await fetch(`https://jsonplaceholder.typicode.com/todos`);
  if(!response.ok) throw new Error("failed");
  console.log(response)
  const data = response.json();
  return data;
}

export const ProductUserById = async(id)=>{
    const response = await fetch (`https://jsonplaceholder.typicode.com/todos/${id}`);

    if(!response.ok) throw new Error("failed");
  console.log(response)
  const data = response.json();
  return data;

}