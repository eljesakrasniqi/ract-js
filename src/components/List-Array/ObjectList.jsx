import React, { useState } from "react";

function ObjectList() {
  const [students, setStudents] = useState([
    {
      id: 1,
      firstName: "Eljesa",
      lastName: "Krasniqi",
    },
    {
      id: 2,
      firstName: "Filani",
      lastName: "Krasniqi",
    },
    {
      id: 3,
      firstName: "Test",
      lastName: "Krasniqi",
    },
  ]);
  const [show, setShow] = useState(false);
  const [isLineThrough, setIsLineThrough] = useState(false); 
  const [selectedId, setSelectedId] = useState(false); 

  console.log(students);

  const handleLineThrough = (id) => {
    setSelectedId(id);
    setIsLineThrough(!isLineThrough);
  };

  return (
    <div>
      <button onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
      <ul>
        {show &&
          students.map((student) => (
            <li
              style={{
                textDecoration:
                  selectedId === student.id ? "line-through" : "none",
              }}
              onClick={() => handleLineThrough(student.id)}
              key={student.id}
            >
              {student.firstName}
            </li>
          ))}
      </ul>
    </div>
  );
}

export default ObjectList;
