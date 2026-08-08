import React from "react";

const About = () => {

  return (
    <>
      <section
        className="py-5"
        style={{
          background: "#fff",
          marginTop: "60px",
        }}
      >
        <div className="container">


          <div className="mb-4">

            <span
              className="d-inline-flex align-items-center px-4 py-2 rounded-pill"
              style={{
                background: "#eef4ff",
                color: "#0d6efd",
                fontSize: "15px",
                fontWeight: "500",
              }}
            >
              <i className="bi bi-info-circle me-2"></i>
              About Us
            </span>

          </div>



          <div className="row gy-5">


            <div className="col-lg-6">

              <h1
                className="fw-bold"
                style={{
                  color: "#29486b",
                  fontSize: "52px",
                  lineHeight: "1.2",
                }}
              >
                Nemo enim ipsam voluptatem quia voluptas aspernatur
              </h1>

              <p
                className="mt-4"
                style={{
                  color: "#666",
                  fontSize: "18px",
                  lineHeight: "32px",
                }}
              >
                Temporibus autem quibusdam et aut officiis debitis aut rerum
                necessitatibus saepe eveniet ut et voluptates repudiandae sint et
                molestiae non recusandae.
              </p>

            </div>


            <div className="col-lg-6">

              <p
                style={{
                  color: "#444",
                  fontSize: "18px",
                  lineHeight: "36px",
                }}
              >
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Consequatur ut sapiente delectus, maiores alias autem
                perferendis doloribus asperiores repellat.
              </p>

              <p
                className="mt-4"
                style={{
                  color: "#444",
                  fontSize: "18px",
                  lineHeight: "36px",
                }}
              >
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Corporis omnis consequatur quisquam ex consequuntur quo omnis.
                Quo eligendi cum amet mollitia dolores praesentium quasi ut.
              </p>

            </div>

          </div>


          <div className="row mt-5 gy-5">

            <div className="col-lg-4">

              <div
                style={{
                  transition: ".3s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div
                  className="d-flex justify-content-center align-items-center rounded-4"
                  style={{
                    width: "72px",
                    height: "72px",
                    background: "#edf4ff",
                  }}
                >
                  <i
                    className="bi bi-bullseye text-primary"
                    style={{ fontSize: "34px" }}
                  ></i>
                </div>

                <h3
                  className="mt-4"
                  style={{
                    color: "#29486b",
                  }}
                >
                  At vero eos
                </h3>

                <p
                  className="mt-3"
                  style={{
                    color: "#666",
                    lineHeight: "32px",
                  }}
                >
                  Nam libero tempore, cum soluta nobis est eligendi optio
                  cumque nihil impedit quo minus id quod maxime placeat.
                </p>

              </div>

            </div>

            <div className="col-lg-4">

              <div
                style={{
                  transition: ".3s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div
                  className="d-flex justify-content-center align-items-center rounded-4"
                  style={{
                    width: "72px",
                    height: "72px",
                    background: "#edf4ff",
                  }}
                >
                  <i
                    className="bi bi-person-check text-primary"
                    style={{ fontSize: "34px" }}
                  ></i>
                </div>

                <h3
                  className="mt-4"
                  style={{
                    color: "#29486b",
                  }}
                >
                  Sed ut perspiciatis
                </h3>

                <p
                  className="mt-3"
                  style={{
                    color: "#666",
                    lineHeight: "32px",
                  }}
                >
                  At vero eos et accusamus et iusto odio dignissimos ducimus
                  qui blanditiis praesentium voluptatum deleniti atque.
                </p>

              </div>

            </div>


            <div className="col-lg-4">

              <div
                style={{
                  transition: ".3s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div
                  className="d-flex justify-content-center align-items-center rounded-4"
                  style={{
                    width: "72px",
                    height: "72px",
                    background: "#edf4ff",
                  }}
                >
                  <i
                    className="bi bi-bar-chart text-primary"
                    style={{ fontSize: "34px" }}
                  ></i>
                </div>

                <h3
                  className="mt-4"
                  style={{
                    color: "#29486b",
                  }}
                >
                  Nemo enim ipsam
                </h3>

                <p
                  className="mt-3"
                  style={{
                    color: "#666",
                    lineHeight: "32px",
                  }}
                >
                  Neque porro quisquam est, qui dolorem ipsum quia dolor sit
                  amet, consectetur, adipisci velit, sed quia non numquam.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      <section className="py-5">

        <div className="container">

          <div className="row align-items-center gy-5">


            <div className="col-lg-3">

              <div className="d-flex">

                {[
                  "https://i.pravatar.cc/80?img=11",
                  "https://i.pravatar.cc/80?img=12",
                  "https://i.pravatar.cc/80?img=13",
                  "https://i.pravatar.cc/80?img=14",
                ].map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt=""
                    className="rounded-circle border border-3 border-primary"
                    style={{
                      width: "60px",
                      height: "60px",
                      objectFit: "cover",
                      marginLeft: i === 0 ? "0" : "-12px",
                    }}
                  />
                ))}

              </div>

            </div>


            <div className="col-lg-3 text-center">

              <h1
                className="fw-bold"
                style={{
                  fontSize: "72px",
                  color: "#29486b",
                }}
              >
                185+
              </h1>

              <h4
                style={{
                  color: "#444",
                  fontWeight: "400",
                }}
              >
                Nemo enim ipsam
              </h4>

            </div>


            <div className="col-lg-3 text-center">

              <h1
                className="fw-bold"
                style={{
                  fontSize: "72px",
                  color: "#29486b",
                }}
              >
                32K
              </h1>

              <h4
                style={{
                  color: "#444",
                  fontWeight: "400",
                }}
              >
                Voluptatem sequi
              </h4>

            </div>


            <div className="col-lg-3 text-center">

              <h1
                className="fw-bold"
                style={{
                  fontSize: "72px",
                  color: "#29486b",
                }}
              >
                128+
              </h1>

              <h4
                style={{
                  color: "#444",
                  fontWeight: "400",
                }}
              >
                Dolor sit consectetur
              </h4>

            </div>

          </div>

        </div>

      </section>



      <section className="pb-5">

        <div className="container">

          <div className="row g-4">


            <div className="col-lg-4">

              <div
                className="position-relative border rounded-4 p-5 h-100"
                style={{
                  transition: ".3s",
                  cursor: "pointer",
                  borderColor: "#edf1f6",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >


                <div
                  className="position-absolute rounded-circle bg-white border d-flex align-items-center justify-content-center"
                  style={{
                    width: "52px",
                    height: "52px",
                    top: "-22px",
                    left: "45px",
                    color: "#0d6efd",
                  }}
                >
                  <i className="bi bi-quote fs-4"></i>
                </div>

                <p
                  style={{
                    color: "#333",
                    lineHeight: "40px",
                    fontSize: "20px",
                  }}
                >
                  Implementing innovative strategies has revolutionized our
                  approach to market challenges and competitive positioning.
                </p>

                <hr className="my-4" />

                <div className="d-flex align-items-center">

                  <img
                    src="https://i.pravatar.cc/100?img=32"
                    className="rounded-circle"
                    style={{
                      width: "55px",
                      height: "55px",
                      objectFit: "cover",
                    }}
                    alt=""
                  />

                  <div className="ms-3">

                    <h4
                      className="mb-1"
                      style={{
                        color: "#29486b",
                        fontSize: "28px",
                      }}
                    >
                      Rachel Bennett
                    </h4>

                    <p
                      className="mb-0"
                      style={{
                        color: "#7b8794",
                      }}
                    >
                      Strategy Director
                    </p>

                  </div>

                </div>

              </div>

            </div>

            <div className="col-lg-4">

              <div
                className="position-relative rounded-4 p-5 h-100"
                style={{
                  background: "#eef5ff",
                  border: "1px solid #cfe0ff",
                  transition: ".3s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >

                <div
                  className="position-absolute rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
                  style={{
                    width: "52px",
                    height: "52px",
                    top: "-22px",
                    left: "45px",
                  }}
                >
                  <i className="bi bi-quote fs-4"></i>
                </div>

                <p
                  style={{
                    color: "#333",
                    lineHeight: "40px",
                    fontSize: "20px",
                  }}
                >
                  Exceptional service delivery and innovative solutions have
                  transformed our business operations, leading to remarkable
                  growth and enhanced customer satisfaction across all
                  touchpoints.
                </p>

                <hr className="my-4" />

                <div className="d-flex align-items-center">

                  <img
                    src="https://i.pravatar.cc/100?img=33"
                    className="rounded-circle"
                    style={{
                      width: "55px",
                      height: "55px",
                      objectFit: "cover",
                    }}
                    alt=""
                  />

                  <div className="ms-3">

                    <h4
                      className="mb-1"
                      style={{
                        color: "#29486b",
                        fontSize: "28px",
                      }}
                    >
                      Daniel Morgan
                    </h4>

                    <p
                      className="mb-0"
                      style={{
                        color: "#7b8794",
                      }}
                    >
                      Chief Innovation Officer
                    </p>

                  </div>

                </div>

              </div>

            </div>

            <div className="col-lg-4">

              <div
                className="position-relative border rounded-4 p-5 h-100"
                style={{
                  borderColor: "#edf1f6",
                  transition: ".3s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >

                <div
                  className="position-absolute rounded-circle bg-white border d-flex align-items-center justify-content-center"
                  style={{
                    width: "52px",
                    height: "52px",
                    top: "-22px",
                    left: "45px",
                    color: "#0d6efd",
                  }}
                >
                  <i className="bi bi-quote fs-4"></i>
                </div>

                <p
                  style={{
                    color: "#333",
                    lineHeight: "40px",
                    fontSize: "20px",
                  }}
                >
                  Strategic partnership has enabled seamless digital
                  transformation and operational excellence.
                </p>

                <hr className="my-4" />

                <div className="d-flex align-items-center">

                  <img
                    src="https://i.pravatar.cc/100?img=35"
                    className="rounded-circle"
                    style={{
                      width: "55px",
                      height: "55px",
                      objectFit: "cover",
                    }}
                    alt=""
                  />

                  <div className="ms-3">

                    <h4 className="mb-1" style={{ color: "#29486b", fontSize: "28px" }}>
                      Emma Thompson
                    </h4>

                    <p className="mb-0" style={{ color: "#7b8794" }} >
                      Digital Lead
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

    </>

  )

}

export default About;  