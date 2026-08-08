import React from 'react'

const Contact = () => {
  return (
    <div className="container">
      <div className="row align-items-center">
        <div className="col-12 col-md-6">
          <h2>Contact Form</h2>
          <form>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" className="form-control" id="name" placeholder='Enter your name' />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" className="form-control" id="email" placeholder='Enter your email' />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea className="form-control" id="message" rows="5" placeholder='Enter your message'></textarea>
            </div>
            <button type="submit" className="btn btn-primary mt-3 me-3">Submit</button>
            <button type="reset" className="btn btn-secondary mt-3 ml-2">Reset</button>
          </form>
        </div>
        <div className="col-12 col-md-6 mt-4">
          <iframe src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d932.8795451181594!2d72.97198626954652!3d20.729781253085065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjDCsDQzJzQ3LjIiTiA3MsKwNTgnMjEuNSJF!5e0!3m2!1sen!2sin!4v1784547613261!5m2!1sen!2sin" width="100%" height="450" style={{border:"0"}} allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
          <ul>
            <li>Phone: (123) 456-7890</li>
            <li>Email: info@company.com</li>
            <li>Address: 123 Main St, Anytown, USA</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Contact