import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setformData] = useState({ name: "", email: "", phone: "" });
  const handleChange = (e) => {
    setformData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault(); //yeh page ka reload hona sa rokta hai
    console.log("The form data is : ", formData);
    alert("The form is submitted successfully");
    setformData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };
  return (
    <>
      <div className="border-4 max-w-90 h-120 pt-15 pb-15 pl-10 pr-10 bg-blue-100">
        <h2 className="font-bold text-xl">Contact us Form</h2>
        <form onSubmit={handleSubmit}>
          <div className="m-4 ">
            Enter you name :{" "}
            <input
              type="text"
              placeholder="Enter name : "
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="border rounded-r-2xl"
            />
          </div>
          <div className="m-4 ">
            Enter your email :{" "}
            <input
              type="email"
              placeholder="Enter email : "
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="border rounded-r-2xl"
            />
          </div>
          <div className="m-4 ">
            Enter your phone no:{" "}
            <input
              type="tel"
              placeholder="Enter phone number : "
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="border rounded-r-2xl"
            />
          </div>
          <div className="m-4 ">
            Enter your feedback :
            <textarea
              name="message"
              value={formData.message}
              placeholder="Write your feedback"
              className="border rounded-r-2xl"
            ></textarea>
          </div>
          <button
            type="submit"
            className="border rounded-2xl pl-3 pr-3 pt-2 pb-2"
          >
            Submit
          </button>
        </form>
      </div>
    </>
  );
}

export default App;
