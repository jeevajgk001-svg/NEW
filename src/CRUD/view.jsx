import axios from "axios";
import { useEffect, useState } from "react";

export default function View() {
  const [d, setD] = useState([]);

  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [number, setNumber] = useState("");

  // Fetch data and sessionStorage values once on mount
  useEffect(() => {
    axios
      .get("https://689b370fe727e9657f6435d4.mockapi.io/react/react-idm")
      .then((res) => setD(res.data))
      .catch((err) => {
        console.error(err.message);
        alert("Error while fetching data");
      });

    setId(sessionStorage.getItem("id"));
    setName(sessionStorage.getItem("name"));
    setAge(sessionStorage.getItem("age"));
    setNumber(sessionStorage.getItem("number"));
  }, []);

  // Delete item
  function del(id) {
    axios
      .delete(`https://689b370fe727e9657f6435d4.mockapi.io/react/react-idm/${id}`) .then(() => {
        alert("Data removed!");
        // Refresh data
        axios
          .get("https://689b370fe727e9657f6435d4.mockapi.io/react/react-idm") .then((res) => setD(res.data))
          .catch((err) => {
            console.error(err.message);
            alert("Error while fetching data");
          });
      })
      .catch((err) => {
        console.error(err);
        alert("Error while removing data");
      });
  }

  // Edit item (store in sessionStorage)
  function ed(item) {
    sessionStorage.setItem("id", item.id);
    sessionStorage.setItem("name", item.name);
    sessionStorage.setItem("age", item.age);
    sessionStorage.setItem("number", item.number);

    setId(item.id);
    setName(item.name);
    setAge(item.age);
    setNumber(item.number);
  }

  // Update item
  function update(e) {
    e.preventDefault();
    axios
      .put(`https://689b370fe727e9657f6435d4.mockapi.io/react/react-idm/${id}`, {
        name,
        age,
        number,
      })
      .then(() => {
        alert("Data updated!");
        setId("");
        setName("");
        setAge("");
        setNumber("");
        // Refresh data
        axios
          .get("https://689b370fe727e9657f6435d4.mockapi.io/react/react-idm")
          .then((res) => setD(res.data));
      })
      .catch(() => {
        alert("Error while updating data");
      });
  }

  return (
    <>
      <h1>Data</h1>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Number</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {d.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.age}</td>
              <td>{item.number}</td>
              <td>
                <button onClick={() => del(item.id)}>Remove</button>
                <button onClick={() => ed(item)}>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Update Data</h2>
      <form onSubmit={update}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <input
          type="text"
          placeholder="Number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
        />
        <input type="submit" value="Update" />
      </form>
    </>
  );
}   