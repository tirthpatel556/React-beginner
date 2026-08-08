import React, { use, useEffect, useRef } from 'react'
import { useState } from 'react'
import axios from 'axios'


const ManageProducts = () => {

  const [editId, setEditId] = useState("")
  const [categoryList, setCategoryList] = useState([])
  const [previewImage, setPreviewImage] = useState("")
  const [data, setData] = useState(
    {
      name: "",
      image: "",
      price: "",
      description: "",
      category: ""
    }
  )

  const fileInput = useRef(null)
  const [productList, setProductList] = useState([])

  const fetchProducts = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/products/all")
      console.log(response.data.products)
      setProductList(response.data.products)
    } catch (error) {
      console.log(error)
    }
  }

  const fetchCategorys = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/category/all")
      console.log(response.data.categorys)
      setCategoryList(response.data.categorys)
    }
     catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchProducts()
    fetchCategorys()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    console.log(data)

    const formData = new FormData()
    formData.append("name", data.name)
    formData.append("price", data.price)
    formData.append("description", data.description)
    formData.append("image", data.image)
    formData.append("category", data.category)


    try {

      if (editId) {
        const response = await axios.put(`http://localhost:3000/api/products/edit/${editId}`, formData)
        console.log(response.data)
        alert(response.data.message)
        setPreviewImage("")
      }
      else {

        const response = await axios.post('http://localhost:3000/api/products/add', formData)
        console.log(response.data)
        alert(response.data.message)
      }
      setData({
        name: "",
        price: "",
        description: "",
        category: ""
      })
      fileInput.current.value = null
      fetchProducts()
    }
    catch (err) {
      console.log(err)
      alert(err.response.data.message)
    }
  }

  const handleDelete = async (id) => {
    try {
      const response = await axios.delete(`http://localhost:3000/api/products/delete/${id}`)
      console.log(response.data)
      alert(response.data.message)
      fetchProducts()
    } catch (err) {
      console.log(err)
    }
  }

  const handleEdit = async (item) => {
    setEditId(item._id)
    setData({
      name: item.name,
      price: item.price,
      description: item.description,
      category: item.category._id
    })

    setPreviewImage(item.image)
  }

  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-md-6 ">
            <h1 className="mt-5">Manage Products</h1>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Product Name</label>
                <input value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} type="text" className="form-control" />
              </div>
              <div className="mb-3">
                <label className='form-label'>Category</label>
                <select className='form-select' value={data.category} onChange={(e) => setData({...data, category: e.target.value})}>
                  <option>
                    Select Category
                    </option>
                  {
                    categoryList.map((item) => (
                      <option value={item._id}>{item.name}</option>
                    ))
                  }
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Image</label>
                <input ref={fileInput} onChange={(e) => setData({ ...data, image: e.target.files[0] })} type="file" className="form-control" />
                {
                  previewImage &&
                  <img width={200} height={200} src={`http://localhost:3000/uploads/${previewImage}`} />
                }
              </div>
              <div className="mb-3">
                <label className="form-label">Product Price</label>
                <input value={data.price} onChange={(e) => setData({ ...data, price: e.target.value })} type="number" className="form-control" />
              </div>
              <div className="mb-3">
                <label className="form-label">Description</label>
                <input value={data.description} onChange={(e) => setData({ ...data, description: e.target.value })} type="text" className="form-control" />
              </div>
              <button type="submit" className="btn btn-primary">Submit</button>
            </form>
          </div>

          <div className="col-md-6 ">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Image</th>
                  <th>Description</th>
                  <th>Price</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {
                  productList.map((item) => (

                    <tr>
                      <td>{item.name}</td>
                      <td>{item.category.name}</td>
                      <td><img width={100} height={100} src={`http://localhost:3000/uploads/${item.image}`} /></td>
                      <td>{item.description}</td>
                      <td>{item.price}</td>
                      <td>
                        <button onClick={() => handleEdit(item)} className='btn btn-success me-2'>Edit</button>
                        <button onClick={() => handleDelete(item._id)} className='btn btn-danger'>Delete</button>
                      </td>
                    </tr>
                  ))
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}

export default ManageProducts