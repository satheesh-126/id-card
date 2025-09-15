import { useEffect, useState } from "react";

function Idcard() {
  const [formData, setFormData] = useState({
    name: "",
    ID: "",
    Email: "",
    phone: "",
    address: "",
    image: "",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleImage = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFormData((prev) => ({
        ...prev,
        image: URL.createObjectURL(e.target.files[0]),
      }));
    }
  };

  useEffect(() => {
    console.log("Name updated:", formData.name);
  }, [formData.name]);

  return (
    <>
      <div>
        <label htmlFor="image">Add image</label>
        <input
          id="image"
          type="file"
          onChange={handleImage}
          className="filetype"
        />

        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
        />

        <label htmlFor="ID">ID</label>
        <input
          id="ID"
          type="text"
          placeholder="Enter ID"
          value={formData.ID}
          onChange={handleChange}
        />

        <label htmlFor="phone">Phone</label>
        <input
          id="phone"
          type="text"
          placeholder="Enter ph.no"
          value={formData.phone}
          onChange={handleChange}
        />

        <label htmlFor="Email">Email</label>
        <input
          id="Email"
          type="text"
          placeholder="Enter Email"
          value={formData.Email}
          onChange={handleChange}
        />

        <label htmlFor="address">Address</label>
        <input
          id="address"
          type="text"
          placeholder="Enter address"
          value={formData.address}
          onChange={handleChange}
        />
      </div>

      <div>
        <img alt="" src={formData.image} id="preview-image" />
        <h2>Name: {formData.name}</h2>
        <h2>ID: {formData.ID}</h2>
        <h2>Phone: {formData.phone}</h2>
        <h2>Email: {formData.Email}</h2>
        <h2>Address: {formData.address}</h2>
      </div>
    </>
  );
}

export default Idcard;
