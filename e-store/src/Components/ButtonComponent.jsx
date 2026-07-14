import React from 'react'

const ButtonComponent = (props) => {
    const myStyle = {
        backgroundColor: "#0d6efd",
        color: "white",
        fontSize: "15px",
        height: "40px", 
        width: "100px",
        margin: "10px",
        border:"1px solid #0d6efd",
        borderRadius: "5px"
    }
  return (
    <button style={myStyle}>{props.btnName}</button>
  )
}

export default ButtonComponent