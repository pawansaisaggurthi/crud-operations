import axios from "axios";
import { useEffect, useState } from "react";


function useProduct() {

  const [data, setData] = useState([])

  useEffect(() => {
    getProductList()
  }, [])

  async function getProductList() {
    const response = await fetch('https://fakestoreapi.com/products');
    const data = await response.json();
    setData(data)
  }

  return data;

}

function App() {

  const api = axios.create({ baseURL: 'https://fakestoreapi.com' })

  const [openForm, setOpenForm] = useState(false);
  const [showAlert, setshowAlert] = useState(false);

  const productForm = {
    title: '',
    category: '',
    price: '',
    image: '',
    description: ''
  }

  const [initialForm, setFormData] = useState(productForm);


  const products = useProduct()

  if (products.length == 0) {
    return <h1>Loading ...</h1>
  }
  
  function edit(product) {
    setFormData(product);
    setOpenForm(true)
  }

  function showDelete(product) {
    setFormData(product);
    setshowAlert(true)
  }

  async function deleteProduct() {
    await api.delete(`/products/${initialForm.id}`);
    setshowAlert(false);
  }

  async function addOrUpdate(product) {
    if (product.id) {
      await api.put(`/products/${product.id}`, product);
      setOpenForm(false);
    } else {
      await api.post('/products', product);
      setOpenForm(false);
    }
  }

  return (
    <>
      <div className="container w-50">

        <div className="d-flex justify-content-between">
          <h1 className="text-grey">Products List</h1>
          <button className="btn btn-primary btn-sm " onClick={() => edit(productForm)}>ADD</button>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Price</th>
              <th>Desctription</th>
              <th>Image</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products && products.map((product) => {
              return (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>{product.title}</td>
                  <td>{product.price}</td>
                  <td>{product.description}</td>
                  <td><img src={product.image} alt={product.title} width="50" /></td>
                  <td className="d-flex gap-2">
                    <button className="btn btn-primary btn-sm" onClick={() => edit(product)}>EDIT</button>
                    <button className="btn btn-danger btn-sm" onClick={() => showDelete(product)}>DELETE</button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        {openForm && <Form closeForm={() => setOpenForm(false)} productInfo={initialForm} addOrUpdate={addOrUpdate}></Form>}
        {showAlert && <ConformationDialogue closeForm={() => setshowAlert(false)} deleteProduct={deleteProduct}></ConformationDialogue>}
      </div>
    </>
  )
}

export default App;


function Form({ closeForm, productInfo, addOrUpdate }) {

  const [product, setProduct] = useState(productInfo)

  function changeInput(event) {
    const { name, value } = event.target;
    setProduct({ ...product, [name]: value })
  }

  return (
    <>
      <div className="form-overlay">
        <form onSubmit={(e) => e.preventDefault()}>
          <div className="d-flex justify-content-between align-items-center">
            <h3>Product Form</h3>
            <h5 className="cursor-pointer" onClick={closeForm}>❌</h5>
          </div>
          <div className="form-group">
            <label>NAME</label>
            <input type="text" value={product.title} className="form-control" name="title" onChange={changeInput} />
          </div>
          <div className="form-group my-2">
            <label>Category</label>
            <select className="form-control" value={product.category} name="category" onChange={changeInput}>
              <option value="-1"></option>
              <option value="mobile">Mobiles</option>
              <option value="cloths">Cloths</option>
              <option value="electronics">Electronics</option>
            </select>
          </div>
          <div className="form-group">
            <label>Description</label>
            <input type="text" value={product.description} className="form-control" name="description" onChange={changeInput} />
          </div>
          <div className="form-group my-2">
            <label>Price</label>
            <input type="text" value={product.price} className="form-control" name="price" onChange={changeInput} />
          </div>
          <div className="form-group">
            <label>ImageUrl</label>
            <input type="text" value={product.image} className="form-control" name="image" onChange={changeInput} />
          </div>
          <div className="d-flex gap-2 text-align-end float-right">
            <button className="btn btn-primary mt-3" onClick={() => addOrUpdate(product)}>{productInfo && productInfo.id ? 'UPDATE' : 'SAVE'}</button>
            <button className="btn btn-secondary mt-3" onClick={closeForm}>CLOSE</button>
          </div>
        </form>
      </div>
    </>
  )
}

function ConformationDialogue({ closeForm, deleteProduct }) {
  return (
    <>
      <div className="form-overlay">
        <form onClick={(e) => e.preventDefault()}>
          <h1>Conformation</h1>
          <p>Are you sure you want delete this product?</p>
          <div className="d-flex gap-2">
            <button className="btn btn-danger" onClick={deleteProduct}>Delete</button>
            <button className="btn btn-secondary" onClick={closeForm}>Close</button>
          </div>
        </form>
      </div>
    </>
  )

}
