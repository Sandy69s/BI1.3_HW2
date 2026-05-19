import Hotels from "./components/Hotels";
import { useState } from 'react';

function App() {

  const [ formData, setFormData ] = useState({
    name:"",
    category:"",
    location:"",
    rating:"",
    website:"",
    phoneNumber:"",
    checkInTime:"",
    checkOutTime:"",
    amenities:"",
    priceRange:"",
    reservationsNeeded:false,
    isParkingAvailable :false,
    isWifiAvailable :false,
    isPoolAvailable :false,
    isSpaAvailable :false,
    isRestaurantAvailable:false,
    photos :"",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(( prevValue ) => ({...prevValue, [name]: type === "checkbox" ? checked : name === "rating" ? parseInt(value) : value}));
  }

  const handleSubmit = async(e) => {
    e.preventDefault();
    console.log(formData);
    try{
      const response = await fetch("https://be-4-1-hw-2-fawn.vercel.app/hotels", 
        {
          method: "Post",
          headers:{ "Content-Type" : "application/json" },
          body: JSON.stringify(formData),
        });
       
      if(!response.ok){
        console.log("Failed to add movie");
      }
      const data = await response.json();
      console.log("Added Data", data);
    }
    catch(error){
      console.log("Error adding data", error);
    }
  }

  return (
    <>
      <h1>Add new Hotel</h1>
      <form onSubmit={ handleSubmit }>
        <label htmlFor="name">Name</label>
        <br />
        <input type="text" name='name' id='name' onChange={ handleChange }/>
        <br />
        <br />
        <label htmlFor="category">Category</label>
        <br />
        <select name="category" id="category" onChange={ handleChange }>
          <option value="Budget">Budget</option>
          <option value="Mid-Range">Mid-Range</option>
          <option value="Luxury">Luxury</option>
          <option value="Boutique">Boutique</option>
          <option value="Resort">Resort</option>
          <option value="Other">Other</option>
        </select>
        <br />
        <br />
        <label htmlFor="location">Location</label>
        <br />
        <input type="text" name='location' id='location' onChange={ handleChange }/>
        <br />
        <br />
        <label htmlFor="rating">Rating</label>
        <br />
        <input type="text" name='rating' id='rating' onChange={ handleChange }/>
        <br />
        <br />
        <label htmlFor="website">Website</label>
        <br />
        <input type="text" name='website' id='website' onChange={ handleChange }/>
        <br />
        <br />
        <label htmlFor="phoneNumber">Phone Number:</label>
        <br />
        <input type="text" name='phoneNumber' id='phoneNumber' onChange={ handleChange }/>
        <br />
        <br />
        <label htmlFor="checkInTime">Check In Time</label>
        <br />
        <input type="text" name='checkInTime' id='checkInTime' onChange={ handleChange }/>
        <br />
        <br />
        <label htmlFor="checkOutTime">Check Out Time</label>
        <br />
        <input type="text" name='checkOutTime' id='checkOutTime' onChange={ handleChange }/>
        <br />
        <br />
        <label htmlFor="amenities">Amenities</label>
        <br />
        <input type="text" name='amenities' id='amenities' onChange={ handleChange }/>
        <br />
        <br />
        <label htmlFor="priceRange">Price Range</label>
        <br />
        <select name="priceRange" id="priceRange" onChange={ handleChange }>
          <option value="$$ (11-30)">$$ (11-30)</option>
          <option value="$$$ (31-60)">$$$ (31-60)</option>
          <option value="$$$$ (61+)">$$$$ (61+)</option>
          <option value="Other">Other</option>
        </select>
        <br />
        <br />
        <input type="checkbox" name='reservationsNeeded' id='reservationsNeeded' onChange={ handleChange }/>
        <label htmlFor="reservationsNeeded">Reservations Needed</label>
        <br />
        <br />
        <input type="checkbox" name='isParkingAvailable' id='isParkingAvailable' onChange={ handleChange }/>
        <label htmlFor="isParkingAvailable">Is Parking Available</label>
        <br />
        <br />
        <input type="checkbox" name='isWifiAvailable' id='isWifiAvailable' onChange={ handleChange }/>
        <label htmlFor="isWifiAvailable">Is Wifi Available</label>
        <br />
        <br />
        <input type="checkbox" name='isPoolAvailable' id='isPoolAvailable' onChange={ handleChange }/>
        <label htmlFor="isPoolAvailable">Is Pool Available</label>
        <br />
        <br />
        <input type="checkbox" name='isSpaAvailable' id='isSpaAvailable' onChange={ handleChange }/>
        <label htmlFor="isSpaAvailable">Is Spa Available</label>
        <br />
        <br />
        <input type="checkbox" name='isRestaurantAvailable' id='isRestaurantAvailable' onChange={ handleChange }/>
        <label htmlFor="isRestaurantAvailable">Is Restaurant Available</label>
        <br />
        <br />
        <label htmlFor="photos">Photos</label>
        <br />
        <input type="text" name='photos' id='photos' onChange={ handleChange }/>
        <br />
        <br />

        <button type='submit'>Submit</button>
      </form>

      <h1>All Hotels</h1>
      <Hotels/>
    </>
  )
}

export default App