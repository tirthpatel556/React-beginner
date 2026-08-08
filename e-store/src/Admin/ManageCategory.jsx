import React, { use, useEffect, useRef } from 'react'
import { useState } from 'react'
import axios from 'axios'


const ManageCategory = () => {

  const [editId, setEditId] = useState("")
  const [previewImage, setPreviewImage] = useState("")
  const [data, setData] = useState(
    {
      name: "",
      image: ""
    }
  )

  const fileInput = useRef(null)
  const [categoryList, setCategoryList] = useState([])

  const fetchCategorys = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/category/all")
      console.log(response.data.categorys)
      setCategoryList(response.data.categorys)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchCategorys()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    console.log(data)

    const formData = new FormData()
    formData.append("name", data.name)
    formData.append("image", data.image)


    try {

      if (editId) {
        const response = await axios.put(`http://localhost:3000/api/category/edit/${editId}`, formData)
        console.log(response.data)
        alert(response.data.message)
        setPreviewImage("")
      }
      else {

        const response = await axios.post('http://localhost:3000/api/category/add', formData)
        console.log(response.data)
        alert(response.data.message)
      }
      setData({
        name: ""
      })
      fileInput.current.value = null
      fetchCategorys()
    }
    catch (err) {
      console.log(err)
      alert(err.response.data.message)
    }
  }

  const handleDelete = async (id) => {
    try {
      const response = await axios.delete(`http://localhost:3000/api/category/delete/${id}`)
      console.log(response.data)
      alert(response.data.message)
      fetchCategorys()

    } catch (err) {
      console.log(err)
    }
  }

  const handleEdit = async (item) => {
    setEditId(item._id)
    setData({
      name: item.name
    })

    setPreviewImage(item.image)
  }
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-md-6 ">
            <h1 className="mt-5">Manage Category</h1>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Category Name</label>
                <input value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} type="text" className="form-control" />
              </div>
              <div className="mb-3">
                <label className="form-label">Image</label>
                <input ref={fileInput} onChange={(e) => setData({ ...data, image: e.target.files[0] })} type="file" className="form-control" />
                {
                  previewImage &&
                  <img width={200} height={200} src={`http://localhost:3000/uploads/${previewImage}`} />
                }
              </div>

              <button type="submit" className="btn btn-primary">Submit</button>
            </form>
          </div>

          <div className="col-md-6 ">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Image</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {
                  categoryList.map((item) => (

                    <tr>
                      <td>{item.name}</td>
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

export default ManageCategory