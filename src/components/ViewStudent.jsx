import React, { useState } from "react";
import NavigationBar from "./NavigationBar";

const ViewStudents = () => {
  const [data] = useState([
    {
      name: "Angel",
      avatar:
        "https://tse3.mm.bing.net/th/id/OIP.a-6135PpWj-MUKVup-xAswHaJL?r=0&pid=Api&P=0&h=180",
      admn: 1234,
      rollno: 13,
      class: "MCA",
    },
    {
      name: "Liya",
      avatar:
        "https://tse3.mm.bing.net/th/id/OIP.a-6135PpWj-MUKVup-xAswHaJL?r=0&pid=Api&P=0&h=180",
      admn: 5678,
      rollno: 37,
      class: "MCA",
    },
    {
      name: "Anu",
      avatar:
        "https://tse3.mm.bing.net/th/id/OIP.a-6135PpWj-MUKVup-xAswHaJL?r=0&pid=Api&P=0&h=180",
      admn: 9012,
      rollno: 16,
      class: "MCA",
    },
    {
      name: "Ann",
      avatar:
        "https://tse3.mm.bing.net/th/id/OIP.a-6135PpWj-MUKVup-xAswHaJL?r=0&pid=Api&P=0&h=180",
      admn: 3456,
      rollno: 17,
      class: "MCA",
    },
    {
      name: "Gadha",
      avatar:
        "https://tse3.mm.bing.net/th/id/OIP.a-6135PpWj-MUKVup-xAswHaJL?r=0&pid=Api&P=0&h=180",
      admn: 7890,
      rollno: 35,
      class: "MCA",
    },
  ]);

  return (
    <div>
      <NavigationBar />

      <div className="container mt-4">
        <div className="row g-4">
          {data.map((value, index) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={index}>
              <div className="card h-100 shadow-sm">
                <img
                  src={value.avatar}
                  className="card-img-top"
                  alt={value.name}
                  style={{ height: "220px", objectFit: "cover" }}
                />

                <div className="card-body text-center">
                  <h5 className="card-title">{value.name}</h5>

                  <p className="card-text">
                    <strong>Admission No:</strong> {value.admn}
                  </p>

                  <p className="card-text">
                    <strong>Roll No:</strong> {value.rollno}
                  </p>

                  <p className="card-text">
                    <strong>Class:</strong> {value.class}
                  </p>

                  <button className="btn btn-primary w-100">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ViewStudents;